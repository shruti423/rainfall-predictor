from flask import Flask, request, jsonify
import joblib
from flask_cors import CORS
import pandas as pd
import numpy as np
from datetime import datetime

# -------------------------
# App initialization
# -------------------------
app = Flask(__name__)
CORS(app)

# -------------------------
# Load model bundle
# -------------------------
bundle = joblib.load("aussie_rain.joblib")

model = bundle["model"]
imputer = bundle["imputer"]
scaler = bundle["scaler"]
encoder = bundle["encoder"]

numeric_cols = bundle["numeric_cols"]
categorical_cols = bundle["categorical_cols"]
encoded_cols = bundle["encoded_cols"]
input_cols = bundle["input_cols"]

# -------------------------
# Health check
# -------------------------
@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"}), 200


# -------------------------
# Prediction endpoint
# -------------------------
@app.route("/predict", methods=["POST"])
@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()
        
        # 1. Map JS keys to Training Column Names
        input_data = {
            "Location": data.get("Location"),
            "MinTemp": float(data.get("MinTemp")),
            "MaxTemp": float(data.get("MaxTemp")),
            "Rainfall": float(data.get("Rainfall")),
            "Sunshine": float(data.get("Sunshine")),
            "Cloud9am": float(data.get("Cloud9am")),
            "Cloud3pm": float(data.get("Cloud3pm")),
            "Humidity9am": float(data.get("Humidity9am")),
            "Humidity3pm": float(data.get("Humidity3pm")),
            "Pressure9am": float(data.get("Pressure9am")),
            "Pressure3pm": float(data.get("Pressure3pm")),
            "WindGustSpeed": float(data.get("WindGustSpeed")),
            "RainToday": data.get("RainToday"), # Already 'Yes'/'No' from JS
            "Date": datetime.today().strftime("%Y-%m-%d")
        }

        # 2. Fill missing features with 'Unknown' instead of hardcoded 'W'/'N'
        # This matches your Notebook logic: .fillna('Unknown')
        for col in categorical_cols:
            if col not in input_data or input_data[col] is None:
                input_data[col] = "Unknown"

        # 3. Create DataFrame and align with Training Schema
        df = pd.DataFrame([input_data])
        for col in input_cols:
            if col not in df.columns:
                df[col] = np.nan # Imputer will handle these later
        
        df = df[input_cols]

        # 4. Numerical Preprocessing
        df[numeric_cols] = imputer.transform(df[numeric_cols])
        df[numeric_cols] = scaler.transform(df[numeric_cols])

        # 5. Categorical Encoding (The 'Unknown' fix)
        cat_encoded = encoder.transform(df[categorical_cols].fillna('Unknown'))
        cat_encoded_df = pd.DataFrame(cat_encoded, columns=encoded_cols)

        # 6. Final Feature Alignment
        df_final = pd.concat([df[numeric_cols].reset_index(drop=True), cat_encoded_df], axis=1)
        df_final = df_final[model.feature_names_in_]

        # 7. Prediction
        proba = model.predict_proba(df_final)[0]
        rain_index = list(model.classes_).index("Yes")
        prob = proba[rain_index]
        pred = "Yes" if prob > 0.5 else "No"

        return jsonify({
            "prediction": pred,
            "probability": round(float(prob), 3),
            "confidence": "High" if abs(prob - 0.5) > 0.2 else "Medium" if abs(prob - 0.5) > 0.1 else "Low"
        })

    except Exception as e:
        print(f"Error: {e}")
        return jsonify({"error": "Prediction failed"}), 500


if __name__ == "__main__":
    app.run(debug=True)
