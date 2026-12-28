import os
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd


app = Flask(__name__)
CORS(app)

model = joblib.load("crop_recommendation_model.pkl")

REQUIRED_FIELDS = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]


@app.route("/")
def home():
    return "Crop Recommendation API Running"


@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json(silent=True)
        if not isinstance(data, dict):
            return jsonify({"error": "Invalid JSON payload"}), 400

        values = []
        for field in REQUIRED_FIELDS:
            if field not in data or data[field] is None or data[field] == "":
                return jsonify({"error": f"Missing required field: {field}"}), 400
            values.append(float(data[field]))

        sample = pd.DataFrame([values], columns=REQUIRED_FIELDS)
        prediction = model.predict(sample)

        return jsonify({
            "recommended_crop": str(prediction[0])
        })
    except (ValueError, TypeError) as e:
        return jsonify({"error": f"Invalid numeric input: {str(e)}"}), 400
    except Exception:
        return jsonify({"error": "Crop prediction failed"}), 500


if __name__ == "__main__":
    debug_mode = os.getenv("FLASK_DEBUG", "false").lower() == "true"
    app.run(host="127.0.0.1", port=8000, debug=debug_mode)