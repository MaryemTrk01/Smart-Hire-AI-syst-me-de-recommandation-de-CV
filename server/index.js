const { exec } = require("child_process");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs"); // for password hashing
const jwt = require("jsonwebtoken"); // for JWT creation
const crypto = require("crypto"); // for email encryption
const EmployeeModel = require("./models/Employee"); // Assuming this is your Employee model


require("dotenv").config();
const { google } = require("googleapis");
const fs = require("fs");
const path = require("path");
const { OpenAI } = require("openai");
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});
const axios = require("axios"); // Make sure to install axios with `npm install axios`

const app = express();
app.use(express.json()); // To parse JSON request bodies
const port = 3001;

const oauth2Client = new google.auth.OAuth2(
  process.env.CLIENT_ID,
  process.env.CLIENT_SECRET,
  process.env.REDIRECT_URL
);

const scopes = ["https://www.googleapis.com/auth/gmail.readonly"];
const Email = require("./models/emailModel"); // Import the Email model

const stringSimilarity = require("string-similarity");


// Configure CORS to allow all origins
app.use(cors({ origin: "*" }));

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("Connected to MongoDB"))
  .catch((error) => console.error("Error connecting to MongoDB:", error));

// JWT Secret Key
const JWT_SECRET = "your-secret-key"; // This should be stored securely

// Function to hash email
const hashEmail = (email) => {
  return crypto.createHash("sha256").update(email).digest("hex");
};

app.post("/signup", async (req, res) => {
  try {
    const { email, password, name } = req.body;

    // Check if email already exists
    const existingUser = await EmployeeModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new EmployeeModel({
      name,
      email,  // ✅ Save email in plain text (not hashed)
      password: hashedPassword,
    });

    await newUser.save();

    res.json({ message: "Signup successful" });
  } catch (error) {
    console.error("Signup Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});


app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await EmployeeModel.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "No user found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Incorrect password" });
    }

    // 🔹 Generate JWT Token
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      JWT_SECRET,
      { expiresIn: "24h" }
    );

    res.json({
      message: "Success",
      token,
      userId: user._id,  // ✅ Make sure userId is sent
    });

  } catch (error) {
    console.error("❌ Login Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});




// Middleware to verify JWT token for protected routes
// Middleware to verify JWT token for protected routes
const verifyToken = (req, res, next) => {
  const token = req.headers["authorization"]?.split(" ")[1]; // Get the token from header

  if (!token) {
    return res
      .status(403)
      .json({ message: "Access denied. No token provided." });
  }

  // Verify token
  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: "Invalid token" });
    }

    req.user = decoded; // Store user info in the request object
    next(); // Proceed to next middleware or route handler
  });
};

app.get("/AuthPage", async (req, res) => {
  const token = req.headers["authorization"]?.split(" ")[1];

  if (!token) {
    return res.redirect(oauth2Client.generateAuthUrl({
      access_type: "offline",
      scope: scopes,
    }));
  }

  jwt.verify(token, JWT_SECRET, async (err, decoded) => {
    if (err) {
      return res.redirect(oauth2Client.generateAuthUrl({
        access_type: "offline",
        scope: scopes,
      }));
    }

    try {
      // 🔹 Retrieve user ID from the database
      const user = await EmployeeModel.findOne({ email: decoded.email });
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // 🔹 Redirect to dashboard with userId
      res.redirect(`http://localhost:5173/dashboard`);
    } catch (error) {
      console.error("❌ Error redirecting:", error.message);
      if (!res.headersSent) {
        res.status(500).send("Redirection failed.");
      }
    }
  });
});

app.get("/callback", async (req, res) => {
  const { code } = req.query;
  const { tokens } = await oauth2Client.getToken(code);
  oauth2Client.setCredentials(tokens);

  readEmails(oauth2Client, res);
  res.redirect(`http://localhost:5173/dashboard`);
});

async function readEmails(auth) {
  const gmail = google.gmail({ version: "v1", auth });
  let relevantEmails = [];
  let nextPageToken = null;

  try {
    do {
      const response = await gmail.users.messages.list({
        userId: "me",
        maxResults: 10,
        pageToken: nextPageToken,
      });

      const messages = response.data.messages || [];
      nextPageToken = response.data.nextPageToken;

      const filteredEmails = await Promise.all(
        messages.map(async (message) => {
          const emailExists = await Email.exists({ messageId: message.id });
          if (emailExists) return null; // Skip already processed emails

          const emailContent = await getEmailContent(message.id, gmail);

          if (emailContent.isJobEmailWithPdf) {
            console.log("✅ Found relevant job email with a PDF attachment!");

            // Save email to the database
            const newEmail = new Email({
              messageId: message.id,
              jobTitle: emailContent.jobTitle,
              senderName: emailContent.senderName,
              senderEmail: emailContent.senderEmail,
              pdfPath: emailContent.pdfPath,
            });

            await newEmail.save();
            return {
              senderName: emailContent.senderName,
              senderEmail: emailContent.senderEmail,
              jobTitle: emailContent.jobTitle,
            };
          }
          return null;
        })
      );

      relevantEmails = relevantEmails.concat(filteredEmails.filter(Boolean));
    } while (nextPageToken);

    console.log("✅ Emails processed successfully.");
    return relevantEmails;
  } catch (error) {
    console.error("❌ Error fetching emails:", error.message);
    return [];
  }
}


async function getEmailContent(emailId, gmail) {
  try {
    const response = await gmail.users.messages.get({
      id: emailId,
      userId: "me",
    });
    const email = response.data;

    const subject =
      email.payload.headers.find((e) => e.name === "Subject")?.value ||
      "No Subject";
    const sender = email.payload.headers.find((e) => e.name === "From")?.value;
    const senderEmail = sender.match(/<([^>]+)>/)?.[1] || sender;

    // Extract sender's name
    const senderName = sender.replace(/<.*?>/, "").trim();

    // Clean the subject to remove unwanted words
    const cleanedSubject = cleanSubject(subject); // Clean the subject before further processing

    // Use OpenAI to recognize job roles from the cleaned subject or sender's name
    const jobTitle = await recognizeJobTitle(cleanedSubject, senderName);

    // Check for attachments
    let hasPdfAttachment = false;
    let pdfPath = null;

    // Function to check recursively for PDF attachments in all parts
    const checkPartsForPdf = async (parts) => {
      for (let part of parts) {
        if (part.filename && part.filename.endsWith(".pdf")) {
          hasPdfAttachment = true;

          if (jobTitle) {
            // Only download PDF if a job title is found
            pdfPath = await downloadPdf(
              emailId,
              part.body.attachmentId,
              part.filename
            );
          }
        }
        if (part.parts) {
          await checkPartsForPdf(part.parts); // Recurse for nested parts
        }
      }
    };

    // Check if there are attachments
    if (email.payload.parts) {
      await checkPartsForPdf(email.payload.parts);
    }

    return {
      senderName,
      senderEmail,
      subject,
      hasPdfAttachment,
      jobTitle: jobTitle || "N/A", // Use the job title detected by OpenAI
      isJobEmailWithPdf: jobTitle && hasPdfAttachment,
      pdfPath, // Path of the PDF file if downloaded
    };
  } catch (error) {
    console.error("Error getting email content:", error.message);
    throw error;
  }
}
async function downloadPdf(emailId, attachmentId, filename) {
  const gmail = google.gmail({ version: "v1", auth: oauth2Client });

  try {
    const response = await gmail.users.messages.attachments.get({
      userId: "me",
      messageId: emailId, // Use the email ID here
      id: attachmentId,
    });

    const fileData = response.data.data;
    const buffer = Buffer.from(fileData, "base64");
    const filePath = path.join(__dirname, "pdfs", filename);

    // Ensure the "pdfs" directory exists
    if (!fs.existsSync(path.dirname(filePath))) {
      fs.mkdirSync(path.dirname(filePath), { recursive: true });
    }

    fs.writeFileSync(filePath, buffer);
    console.log(`PDF saved at: ${filePath}`);
    return filePath;
  } catch (error) {
    console.error("Error downloading PDF:", error.message);
    throw new Error("Failed to download PDF.");
  }
}
async function recognizeJobTitle(subject, senderName) {
  const jobTitles = [
    "Backend Developer",
    "Full-Stack Developer",
    "Web Designer",
    "UX Designer",
    "DevOps Engineer",
    "Mobile Developer",
    "Database Administrator",
    "QA Engineer",
    "full-stack developer",
    "Frontend Developer",
  ];

  try {
    // Normalize subject and sender name to lowercase for case-insensitive matching
    const normalizedSubject = subject.toLowerCase();
    const normalizedSenderName = senderName.toLowerCase();

    // Remove common extra words like "position", "job", "application" from the subject
    const cleanedSubject = normalizedSubject
      .replace(/\b(position|job|application|vacancy|role)\b/g, "")
      .trim();

    // Find the best match from the jobTitles list using fuzzy matching
    const allMatches = jobTitles.map((title) => {
      const subjectMatchScore = stringSimilarity.compareTwoStrings(
        cleanedSubject,
        title.toLowerCase()
      );
      return { title, score: subjectMatchScore };
    });

    // Find the title with the highest similarity score (above 0.8 threshold)
    const bestMatch = allMatches.reduce((prev, current) =>
      prev.score > current.score ? prev : current
    );

    // If the best match score is above the threshold, return the matched title
    if (bestMatch.score >= 0.8) {
      return bestMatch.title;
    }

    // If no good match is found, return null
    return null;
  } catch (error) {
    console.error("Error recognizing job title:", error.message);
    return null;
  }
}
function cleanSubject(subject) {
  // List of words/phrases to remove from the subject
  const removeWords = [
    "position",
    "role",
    "job",
    "opening",
    "vacancy",
    "listing",
    "opportunity",
    "announcement",
    "application",
    "resume",
    "cover letter",
    "cv",
    "submission",
    "letter",
    "document",
    "request",
    "apply",
    "hiring",
    "seeking",
    "looking for",
    "at",
    "in",
    "based",
    "remote",
    "urgent",
    "full-time",
    "part-time",
    "temporary",
    "freelance",
    "contract",
    "senior",
    "junior",
    "experienced",
    "entry-level",
    "interview",
    "recruitment",
    "shortlisting",
    "selection",
    "process",
    "screening",
    "evaluation",
    "interested",
    "on",
    "for",
    "in",
    "opening",
    "vacancy",
    "listing",
    "opportunity",
    "announcement",
    "resume",
    "cover letter",
    "cv",
    "submission",
    "letter",
    "document",
    "request",
    "apply",
    "hiring",
    "seeking",
    "looking for",
    "at",
    "in",
    "based",
    "remote",
    "urgent",
    "full-time",
    "part-time",
    "temporary",
    "freelance",
    "contract",
    "senior",
    "junior",
    "experienced",
    "entry-level",
    "interview",
    "recruitment",
    "shortlisting",
    "selection",
    "process",
    "screening",
    "evaluation",
    "interested",
    "on",
    "for",
    "in",
    "web",
    "Applied",
    "I",
    "Position",
    "applied",
  ];

  // Normalize the subject to lowercase and remove unwanted words
  let cleanedSubject = subject.toLowerCase();

  // Remove each word in the list using a regular expression
  removeWords.forEach((word) => {
    const regex = new RegExp(`\\b${word}\\b`, "g");
    cleanedSubject = cleanedSubject.replace(regex, "").trim();
  });

  return cleanedSubject;
}
// Route pour récupérer tous les emails
app.get("/emails", async (req, res) => {
  try {
    const emails = await Email.find(); // Récupérer tous les emails
    res.status(200).json(emails); // Envoyer les emails en réponse
  } catch (error) {
    console.error("Erreur lors de la récupération des emails:", error);
    res
      .status(500)
      .json({ message: "Erreur lors de la récupération des emails" });
  }
});
const validJobTitles = [
     "Backend Developer",
    "Full-Stack Developer",
    "Web Designer",
    "UX Designer",
    "DevOps Engineer",
    "Mobile Developer",
    "Database Administrator",
    "QA Engineer",
    "full-stack developer",
    "Frontend Developer"]; 

// ✅ Serve PDFs from the "pdfs" folder
app.use("/pdfs", express.static(path.join(__dirname, "pdfs")));
// ✅ Route: Call Flask API for Resume Matching
app.post("/recommendations", async (req, res) => {
  try {
    const { jobDescription } = req.body;

    // Ensure job description is provided
    if (!jobDescription) {
      return res.status(400).json({ error: "Job description is required" });
    }

    // Call Python API (Flask)
    const response = await axios.post("http://127.0.0.1:5001/match", {
      job_description: jobDescription,
    });

    // Return matched resumes
    res.json(response.data);
  } catch (error) {
    console.error("Error calling Python API:", error.message);
    
    // Handle errors gracefully
    res.status(500).json({
      error: "Failed to process CVs",
      details: error.response?.data || "Internal Server Error",
    });
  }
});




// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

