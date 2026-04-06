from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.model import predict_text
from app.schemas import TextRequest

app = FastAPI(title="Mental Health Risk Prediction API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "API Running"}

@app.post("/predict")
def predict(request: TextRequest):
    return predict_text(request.text)