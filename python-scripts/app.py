from flask import Flask, request, jsonify
import os
import docx2txt
import PyPDF2
import numpy as np
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity
from sklearn.ensemble import RandomForestClassifier
import spacy
from pymongo import MongoClient

app = Flask(__name__)

# Load NLP Model for Skill Extraction
nlp = spacy.load("en_core_web_sm")

# Load Pre-trained Sentence Transformer Model
bert_model = SentenceTransformer('all-MiniLM-L6-v2')

# MongoDB Connection
MONGO_URI = "mongodb://localhost:27017/jobEmails"
client = MongoClient(MONGO_URI)
db = client["jobEmails"]
email_collection = db["emails"]

# Path for Stored Resumes
PDF_FOLDER = "../server/pdfs"

# Machine Learning Classifier (Train Model with Sample Data)
clf = RandomForestClassifier()
X_train = np.array([
    [0.9, 5], [0.85, 3], [0.75, 2], [0.6, 1], [0.3, 0]
])
y_train = [1, 1, 1, 0, 0]  # 1 = Good Fit, 0 = Bad Fit
clf.fit(X_train, y_train)

# Functions to Extract Text from Different File Formats
def extract_text_from_pdf(file_path):
    text = ""
    with open(file_path, 'rb') as file:
        reader = PyPDF2.PdfReader(file)
        for page in reader.pages:
            extracted_text = page.extract_text()
            if extracted_text:
                text += extracted_text + " "
    return text.strip()

def extract_text_from_docx(file_path):
    return docx2txt.process(file_path)

def extract_text_from_txt(file_path):
    with open(file_path, 'r', encoding='utf-8') as file:
        return file.read()

def extract_text(file_path):
    if file_path.endswith('.pdf'):
        return extract_text_from_pdf(file_path)
    elif file_path.endswith('.docx'):
        return extract_text_from_docx(file_path)
    elif file_path.endswith('.txt'):
        return extract_text_from_txt(file_path)
    else:
        return ""

# Function to Extract Skills and Experience
def extract_skills_experience(resume_text):
    doc = nlp(resume_text)
    skills = []
    experience = 0
    
    for ent in doc.ents:
        if ent.label_ in ["ORG", "GPE", "PERSON"]:
            skills.append(ent.text)
        if "year" in ent.text or "years" in ent.text:
            try:
                experience += int(ent.text.split()[0])
            except:
                pass
    
    return {"skills": list(set(skills)), "experience": experience}

# Function to Compute Similarity Using BERT
def compute_similarity(job_description, resumes):
    job_embedding = bert_model.encode([job_description])[0]
    resume_embeddings = bert_model.encode(resumes)
    return cosine_similarity([job_embedding], resume_embeddings)[0]

# Machine Learning Classifier for Job Fit Prediction
def predict_fit(ai_score, experience):
    return clf.predict([[ai_score, experience]])[0]  # 1 = Good Fit, 0 = Bad Fit

# Flask API for Matching Resumes
@app.route('/match', methods=['POST'])
def match_resumes():
    data = request.json
    job_description = data.get('job_description')
    
    if not job_description:
        return jsonify({"error": "Job description is required"}), 400
    
    resume_files = [f for f in os.listdir(PDF_FOLDER) if f.endswith(('.pdf', '.docx', '.txt'))]
    if not resume_files:
        return jsonify({"error": "No CVs found in database"}), 400
    
    resumes = []
    file_names = []
    experiences = []

    for resume_file in resume_files:
        file_path = os.path.join(PDF_FOLDER, resume_file)
        resume_text = extract_text(file_path)
        extracted_info = extract_skills_experience(resume_text)
        experiences.append(extracted_info["experience"])
        
        if resume_text:
            resumes.append(resume_text)
            file_names.append(resume_file)
    
    if not resumes:
        return jsonify({"error": "No valid text extracted from resumes"}), 400
    
    similarities = compute_similarity(job_description, resumes)
    
    results = []
    for i, pdf_name in enumerate(file_names):
        ai_score = similarities[i]
        experience = experiences[i]
        fit_prediction = predict_fit(ai_score, experience)
        
        email_metadata = email_collection.find_one({"pdfPath": {"$regex": pdf_name, "$options": "i"}})
        sender_name = email_metadata.get("senderName", "Unknown Sender") if email_metadata else "Unknown Sender"
        sender_email = email_metadata.get("senderEmail", "Unknown Email") if email_metadata else "Unknown Email"
        
        results.append({
            "pdfName": pdf_name,
            "score": round(float(ai_score), 2),
            "experience": int(experience),
            "predictedFit": "Good Fit" if fit_prediction == 1 else "Bad Fit",
            "senderName": sender_name,
            "senderEmail": sender_email,
            "pdfPath": f"/pdfs/{pdf_name}"
        })
    
    # Sort results by highest similarity score and return only the top 3
    results = sorted(results, key=lambda x: x["score"], reverse=True)[:3]
    
    return jsonify(results)

if __name__ == '__main__':
    app.run(port=5001, debug=True)
