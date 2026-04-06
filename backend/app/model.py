import torch
import numpy as np
from transformers import AutoTokenizer, AutoModelForSequenceClassification

DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")

MODEL_PATH = "bert_model"

tokenizer = AutoTokenizer.from_pretrained(MODEL_PATH)
model = AutoModelForSequenceClassification.from_pretrained(MODEL_PATH)

model.to(DEVICE)
model.eval()

LABELS = ["depression", "anxiety", "suicidal", "loneliness"]

def predict_text(text: str):

    inputs = tokenizer(
        text,
        return_tensors="pt",
        truncation=True,
        padding=True,
        max_length=256
    )

    inputs = {k: v.to(DEVICE) for k, v in inputs.items()}

    with torch.no_grad():
        outputs = model(**inputs)

    probs = torch.sigmoid(outputs.logits)[0].cpu().numpy()

    result = {}

    for i, label in enumerate(LABELS):
        result[label] = float(probs[i])

    # 🔥 Always compute overall risk
    overall_risk = float(np.max(probs))
    suicidal_score = probs[2]

    # 🔥 Priority-based logic
    if suicidal_score > 0.75:
        level = "Critical"
    elif suicidal_score > 0.55:
        level = "High"
    elif overall_risk > 0.65:
        level = "High"
    elif overall_risk > 0.4:
        level = "Moderate"
    else:
        level = "Low"

    return {
        "scores": result,
        "overall_risk": overall_risk,
        "risk_level": level
    }