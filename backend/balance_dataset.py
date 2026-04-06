import pandas as pd

INPUT_PATH = "../data/mental_health_2019.csv"
OUTPUT_PATH = "../data/mental_health_2019_balanced.csv"

df = pd.read_csv(INPUT_PATH)

target_size = 10000

balanced_dfs = []

labels = ["depression", "anxiety", "suicidal", "loneliness"]

for label in labels:
    subset = df[df[label] == 1]
    subset_sample = subset.sample(n=min(target_size, len(subset)), random_state=42)
    balanced_dfs.append(subset_sample)

balanced_df = pd.concat(balanced_dfs)

balanced_df = balanced_df.sample(frac=1, random_state=42).reset_index(drop=True)

balanced_df.to_csv(OUTPUT_PATH, index=False)

print("Balanced dataset created.")
print("Total samples:", len(balanced_df))
print("\nNew distribution:")
print(balanced_df[labels].sum())