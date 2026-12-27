# Smart Hire AI

Smart Hire AI est une application web de recrutement qui aide les recruteurs à centraliser les CV reçus par e-mail, à les analyser avec des techniques de NLP et de Machine Learning, puis à recommander les profils les plus proches d'une description de poste.

## Fonctionnalités

- création de compte et connexion avec authentification JWT ;
- connexion à Gmail avec Google OAuth ;
- détection des e-mails de candidature et téléchargement des CV en PDF ;
- consultation des candidatures et de leurs informations ;
- saisie d'une description de poste ;
- extraction du texte, des compétences et de l'expérience depuis les CV ;
- calcul de similarité sémantique avec Sentence Transformers ;
- classement et affichage des trois CV les plus pertinents.

## Architecture

Le projet contient trois services :

```text
finale/
├── client/           Interface React + Vite + Tailwind CSS (port 5173)
├── server/           API Node.js + Express + MongoDB (port 3001)
│   ├── models/       Modèles Mongoose
│   └── pdfs/         CV téléchargés localement (non versionnés)
└── python-scripts/   API Flask de recommandation IA (port 5001)
```

Le navigateur communique avec l'API Express. Celle-ci gère l'authentification, Gmail, MongoDB et les fichiers, puis appelle l'API Flask pour analyser et classer les CV.

## Technologies utilisées

- **Frontend :** React 18, Vite, React Router, Axios et Tailwind CSS
- **Backend :** Node.js, Express, Mongoose, JWT, Google APIs et OpenAI
- **IA :** Python, Flask, spaCy, Sentence Transformers, scikit-learn et PyPDF2
- **Base de données :** MongoDB

## Prérequis

- Node.js et npm ;
- Python 3.10 ou plus récent ;
- MongoDB en local ou un cluster MongoDB Atlas ;
- un projet Google Cloud avec l'API Gmail et OAuth 2.0 configurés ;
- une clé API OpenAI.

## Installation

### 1. Cloner le projet

```bash
git clone https://github.com/MaryemTrk01/Smart-Hire-AI-syst-me-de-recommandation-de-CV.git
cd Smart-Hire-AI-syst-me-de-recommandation-de-CV
```

### 2. Configurer le backend Node.js

```bash
cd server
npm install
```

Copier `server/.env.example` vers `server/.env`, puis remplacer les valeurs d'exemple :

```env
CLIENT_ID=identifiant_client_google
CLIENT_SECRET=secret_client_google
REDIRECT_URL=http://localhost:3001/callback
MONGO_URI=mongodb://127.0.0.1:27017/jobEmails
OPENAI_API_KEY=cle_api_openai
```

Dans Google Cloud Console, ajouter `http://localhost:3001/callback` aux URI de redirection autorisés du client OAuth.

### 3. Configurer le service Python

Depuis la racine du projet :

```bash
cd python-scripts
python -m venv .venv
```

Activer l'environnement virtuel :

```powershell
# Windows PowerShell
.\.venv\Scripts\Activate.ps1
```

```bash
# macOS / Linux
source .venv/bin/activate
```

Installer les dépendances et le modèle spaCy :

```bash
pip install -r requirements.txt
pip install sentence-transformers spacy
python -m spacy download en_core_web_sm
```

### 4. Configurer le frontend

```bash
cd client
npm install
```

## Lancement du projet

MongoDB doit être actif. Ouvrir ensuite trois terminaux depuis la racine du projet.

Terminal 1 — service IA :

```bash
cd python-scripts
# Activer .venv si nécessaire
python app.py
```

Terminal 2 — API Express :

```bash
cd server
npm start
```

Terminal 3 — interface web :

```bash
cd client
npm run dev
```

Ouvrir ensuite [http://localhost:5173](http://localhost:5173) dans le navigateur.

## Ajouter des CV sans Gmail

Pour tester directement la recommandation, placer des fichiers `.pdf`, `.docx` ou `.txt` dans `server/pdfs/`. Ce dossier est ignoré par Git afin de protéger les données personnelles des candidats.

## API principale

| Méthode | Route | Description |
| --- | --- | --- |
| POST | `/signup` | Créer un compte recruteur |
| POST | `/login` | Se connecter et obtenir un JWT |
| GET | `/AuthPage` | Démarrer l'autorisation Gmail |
| GET | `/callback` | Traiter le retour Google OAuth |
| GET | `/emails` | Lister les candidatures enregistrées |
| POST | `/recommendations` | Obtenir les CV recommandés |
| POST | `http://127.0.0.1:5001/match` | Analyser et classer les CV avec Flask |

## Sécurité et données

Les fichiers `.env`, les dépendances locales, les environnements virtuels et les CV ne sont pas envoyés sur GitHub. Ne jamais publier les clés Google/OpenAI ni des CV réels sans l'accord des candidats.

