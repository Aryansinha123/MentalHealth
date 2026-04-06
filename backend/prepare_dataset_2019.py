import os
import pandas as pd

# 🔹 CHANGE THIS PATH to your actual dataset path

DATA_PATH = "../data/raw/2019"
# Output file
OUTPUT_PATH = "../data/mental_health_2019.csv"
# Label mapping
label_map = {
    "dep": "depression",
    "ani": "anxiety",
    "anx": "anxiety",
    "sw": "suicidal",
    "lone": "loneliness"
}

all_data = []

for month_folder in os.listdir(DATA_PATH):
    month_path = os.path.join(DATA_PATH, month_folder)

    if os.path.isdir(month_path):

        for file in os.listdir(month_path):
            file_lower = file.lower()

            for prefix, label_name in label_map.items():
                if file_lower.startswith(prefix):

                    file_path = os.path.join(month_path, file)
                    print(f"Processing: {file_path}")

                    try:
                        df = pd.read_csv(file_path)

                        # Remove removed posts
                        df = df[df["selftext"] != "[removed]"]

                        # Combine title + selftext
                        df["text"] = df["title"].fillna("") + " " + df["selftext"].fillna("")

                        # Initialize label columns
                        df["depression"] = 0
                        df["anxiety"] = 0
                        df["suicidal"] = 0
                        df["loneliness"] = 0

                        # Assign correct label
                        df[label_name] = 1

                        # Keep only necessary columns
                        final_df = df[["text", "depression", "anxiety", "suicidal", "loneliness"]]

                        # Remove short texts
                        final_df = final_df[final_df["text"].str.len() > 20]

                        all_data.append(final_df)

                    except Exception as e:
                        print(f"Error reading {file_path}: {e}")

# Merge all data
merged = pd.concat(all_data, ignore_index=True)

# Shuffle dataset
merged = merged.sample(frac=1, random_state=42).reset_index(drop=True)

# Save final dataset
os.makedirs("../data", exist_ok=True)
merged.to_csv(OUTPUT_PATH, index=False)

print("\n✅ Dataset preparation complete.")
print("Total samples:", len(merged))