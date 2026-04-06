import torch
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from transformers import (
    BertTokenizer,
    BertForSequenceClassification,
    Trainer,
    TrainingArguments
)
from datasets import Dataset

# Load balanced dataset
df = pd.read_csv("../data/mental_health_2019_balanced.csv")

label_cols = ["depression", "anxiety", "suicidal", "loneliness"]

# Create multi-label column as FLOAT
df["labels"] = df[label_cols].astype("float32").values.tolist()

# Keep only required columns
df = df[["text", "labels"]]

# Train-validation split
train_df, val_df = train_test_split(df, test_size=0.2, random_state=42)

train_dataset = Dataset.from_pandas(train_df)
val_dataset = Dataset.from_pandas(val_df)

tokenizer = BertTokenizer.from_pretrained("bert-base-uncased")

def tokenize_function(example):
    return tokenizer(
        example["text"],
        padding="max_length",
        truncation=True,
        max_length=128
    )

train_dataset = train_dataset.map(tokenize_function, batched=True)
val_dataset = val_dataset.map(tokenize_function, batched=True)

train_dataset.set_format(
    type="torch",
    columns=["input_ids", "attention_mask", "labels"]
)

val_dataset.set_format(
    type="torch",
    columns=["input_ids", "attention_mask", "labels"]
)

model = BertForSequenceClassification.from_pretrained(
    "bert-base-uncased",
    num_labels=4,
    problem_type="multi_label_classification"
)

training_args = TrainingArguments(
    output_dir="../models",
    per_device_train_batch_size=8,
    per_device_eval_batch_size=8,
    num_train_epochs=2,
    learning_rate=2e-5,
    weight_decay=0.01,
    logging_steps=100,
    save_strategy="epoch",
    evaluation_strategy="epoch"
)

trainer = Trainer(
    model=model,
    args=training_args,
    train_dataset=train_dataset,
    eval_dataset=val_dataset
)

trainer.train()

model.save_pretrained("../models/bert_model")
tokenizer.save_pretrained("../models/bert_model")

print("Training complete.")