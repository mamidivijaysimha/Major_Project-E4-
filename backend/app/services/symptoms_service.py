import pandas as pd

# Load dataset
df = pd.read_csv("app/data/dataset.csv")

# Normalize column names
df.columns = df.columns.str.strip().str.lower()

# Detect disease column automatically
disease_col = None
for col in df.columns:
    if "disease" in col:
        disease_col = col
        break

if disease_col is None:
    raise Exception("❌ No disease column found in dataset")

# Get symptom columns
symptom_cols = [col for col in df.columns if col != disease_col]


def analyze_symptoms_chat(user_symptoms):
    user_symptoms = set([s.lower().strip() for s in user_symptoms])

    matched_diseases = []
    next_symptoms = []

    for _, row in df.iterrows():
        disease = row[disease_col]

        # Get symptoms for this row
        row_symptoms = set(
            [str(row[col]).strip().lower() for col in symptom_cols if str(row[col]) != "nan"]
        )

        # Check match
        if user_symptoms.issubset(row_symptoms):
            matched_diseases.append(disease)

            # Suggest next symptoms
            remaining = row_symptoms - user_symptoms
            next_symptoms.extend(list(remaining))

    # ✅ REMOVE DUPLICATES
    matched_diseases = list(set(matched_diseases))
    next_symptoms = list(set(next_symptoms))

    # Limit suggestions
    next_symptoms = next_symptoms[:10]

    # Final condition
    if len(matched_diseases) == 1:
        return {
            "message": "Diagnosis complete",
            "final": True,
            "disease": matched_diseases[0],
        }

    return {
        "message": "Select more symptoms to narrow down diagnosis",
        "final": False,
        "possible_diseases": matched_diseases,
        "next_question": next_symptoms,
    }