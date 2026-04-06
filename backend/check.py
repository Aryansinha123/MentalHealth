import pandas as pd

df = pd.read_csv("../data/mental_health_2019.csv")

print("Total samples:", len(df))
print("\nLabel distribution:")
print(df[["depression","anxiety","suicidal","loneliness"]].sum())