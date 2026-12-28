import os
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd

app = Flask(__name__)
CORS(app)

# Load model
model = joblib.load("crop_yield_prediction_model.pkl")

FEATURE_COLUMNS = list(model.feature_names_in_)

# Crop mapping (matches sklearn LabelEncoder alphabetical order)
crop_mapping = {
    "Cassava": 0,
    "Maize": 1,
    "Plantains and others": 2,
    "Potatoes": 3,
    "Rice, paddy": 4,
    "Sorghum": 5,
    "Soybeans": 6,
    "Sweet potatoes": 7,
    "Wheat": 8,
    "Yams": 9
}

INDIA_CODE = 42


@app.route("/")
def home():
    return "Yield Prediction API Running"


@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json(silent=True)
        if not isinstance(data, dict):
            return jsonify({"success": False, "error": "Invalid JSON payload"}), 400

        for field in ["crop", "rainfall", "pesticides", "temperature"]:
            if field not in data or data[field] is None or data[field] == "":
                return jsonify({"success": False, "error": f"Missing required field: {field}"}), 400

        crop = data["crop"]
        rainfall = float(data["rainfall"])
        pesticides = float(data["pesticides"])
        temperature = float(data["temperature"])

        if crop not in crop_mapping:
            return jsonify({
                "success": False,
                "error": "Invalid crop name"
            }), 400

        crop_code = crop_mapping[crop]

        sample = pd.DataFrame([[
            INDIA_CODE,
            crop_code,
            rainfall,
            pesticides,
            temperature
        ]], columns=FEATURE_COLUMNS)

        prediction = model.predict(sample)

        return jsonify({
            "success": True,
            "predicted_yield": round(float(prediction[0]), 2)
        })
    except (ValueError, TypeError) as e:
        return jsonify({"success": False, "error": f"Invalid numeric input: {str(e)}"}), 400
    except Exception:
        return jsonify({"success": False, "error": "Yield prediction failed"}), 500


if __name__ == "__main__":
    debug_mode = os.getenv("FLASK_DEBUG", "false").lower() == "true"
    app.run(host="127.0.0.1", port=8004, debug=debug_mode)