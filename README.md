# Aura - Mental Health Dashboard

Aura is a modern, AI-powered mental health dashboard that uses Natural Language Processing (NLP) to analyze text and provide emotional insights and risk assessments. This repository contains the complete stack, including the machine learning data/models, FastAPI backend, and Next.js frontend.

## Project Structure

This is a monorepo containing four main directories:

-   `backend/` - FastAPI server that handles NLP inference using a fine-tuned BERT model.
-   `frontend/` - Next.js React application with a beautiful glowing neon-glassmorphism aesthetic, tabbed history tracking using `localStorage`, and crisis resources.
-   `models/` - Notebooks and training scripts for creating the initial model files.
-   `data/` - Raw and processed datasets (ignored in git due to size).

## Prerequisites

-   Node.js (v18+)
-   Python (3.8+)

## Setup Instructions

### 1. Backend Setup

The backend serves the AI model and provides the prediction API.

```bash
cd backend
python -m venv venv
# Activate the virtual environment
# Windows:
.\\venv\\Scripts\\activate
# Mac/Linux:
# source venv/bin/activate

pip install -r requirements.txt
```

> **Note on Model Weights:** The trained BERT model weights (in `backend/bert_model`) and the large dataset CSVs (in `data/`) exceed GitHub's file size limits and are excluded from the repository. You will either need to add your own `model.safetensors` into the `backend/bert_model` path or run the training script locally.

Run the FastAPI backend:
```bash
python -m uvicorn app.main:app --host 0.0.0.1 --port 8000 --reload
```
The API documentation will be available at `http://localhost:8000/docs`.

### 2. Frontend Setup

The frontend provides the main "Aura" Dashboard UI for the user.

```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:3000` to interact with the dashboard. Let your thoughts flow and let Aura provide insights privately.

## Technologies Used

-   **Frontend:** Next.js, React, Vanilla CSS, Fetch API
-   **Backend:** FastAPI, Uvicorn, Python
-   **Machine Learning:** PyTorch, Hugging Face `transformers` (BERT)

## Features

-   **Deep NLP Analysis**: Realtime text classification of symptoms corresponding to mental health risks (Depression, Anxiety, Suicidal ideation, Loneliness).
-   **Assessment Journal**: Automatically maintains a history of past session entries in `localStorage` for privacy-first mood tracking.
-   **Dynamic Dashboard**: Modern layout with tabs switching smoothly between new interactions, history, and resources.
-   **Help Resources Panel**: Immediately provides recognized global lifelines.
