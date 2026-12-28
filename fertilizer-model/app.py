import os
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd

app = Flask(__name__)
CORS(app)

# Load model
model = joblib.load("fertilizer_recommendation_model.pkl")

# Load fertilizer encoder
encoder = joblib.load("fertilizer_encoder.pkl")

# Matches sklearn LabelEncoder alphabetical order used during training
soil_mapping = {
    "Black": 0,
    "Clayey": 1,
    "Loamy": 2,
    "Red": 3,
    "Sandy": 4
}

crop_mapping = {
    "Barley": 0,
    "Cotton": 1,
    "Ground Nuts": 2,
    "Maize": 3,
    "Millets": 4,
    "Oil seeds": 5,
    "Paddy": 6,
    "Pulses": 7,
    "Sugarcane": 8,
    "Tobacco": 9,
    "Wheat": 10
}

FEATURE_COLUMNS = list(model.feature_names_in_)
NUMERIC_FIELDS = ["temperature", "humidity", "moisture", "nitrogen", "potassium", "phosphorous"]


@app.route("/")
def home():
    return "Fertilizer Recommendation API Running"


@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json(silent=True)
        if not isinstance(data, dict):
            return jsonify({"success": False, "error": "Invalid JSON payload"}), 400

        for field in NUMERIC_FIELDS + ["soil_type", "crop_type"]:
            if field not in data or data[field] is None or data[field] == "":
                return jsonify({"success": False, "error": f"Missing required field: {field}"}), 400

        soil_type = data["soil_type"]
        crop_type = data["crop_type"]

        if soil_type not in soil_mapping:
            return jsonify({"success": False, "error": f"Invalid soil_type: {soil_type}"}), 400
        if crop_type not in crop_mapping:
            return jsonify({"success": False, "error": f"Invalid crop_type: {crop_type}"}), 400

        row = [
            float(data["temperature"]),
            float(data["humidity"]),
            float(data["moisture"]),
            soil_mapping[soil_type],
            crop_mapping[crop_type],
            float(data["nitrogen"]),
            float(data["potassium"]),
            float(data["phosphorous"])
        ]

        sample = pd.DataFrame([row], columns=FEATURE_COLUMNS)
        prediction = model.predict(sample)
        fertilizer = encoder.inverse_transform(prediction)[0]

        return jsonify({
            "success": True,
            "fertilizer": str(fertilizer)
        })
    except (ValueError, TypeError) as e:
        return jsonify({"success": False, "error": f"Invalid numeric input: {str(e)}"}), 400
    except Exception:
        return jsonify({"success": False, "error": "Fertilizer prediction failed"}), 500


if __name__ == "__main__":
    debug_mode = os.getenv("FLASK_DEBUG", "false").lower() == "true"
    app.run(host="127.0.0.1", port=8002, debug=debug_mode)