import os
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd

app = Flask(__name__)
CORS(app)

model = joblib.load("irrigation_recommendation_model.pkl")

FEATURE_COLUMNS = list(model.feature_names_in_)

INT_FIELD_RANGES = {
    "Soil_Type": (0, 3),
    "Crop_Type": (0, 5),
    "Crop_Growth_Stage": (0, 3),
    "Season": (0, 2),
    "Irrigation_Type": (0, 3),
    "Water_Source": (0, 3),
    "Mulching_Used": (0, 1),
    "Region": (0, 4),
}

# Matches sklearn LabelEncoder alphabetical order used during training
IRRIGATION_MAP = {
    0: "High",
    1: "Low",
    2: "Medium"
}


@app.route("/")
def home():
    return "Irrigation Recommendation API Running"


@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json(silent=True)
        if not isinstance(data, dict):
            return jsonify({"success": False, "error": "Invalid JSON payload"}), 400

        row = []
        for field in FEATURE_COLUMNS:
            if field not in data or data[field] is None or data[field] == "":
                return jsonify({"success": False, "error": f"Missing required field: {field}"}), 400

            if field in INT_FIELD_RANGES:
                val = int(data[field])
                low, high = INT_FIELD_RANGES[field]
                if val < low or val > high:
                    return jsonify({
                        "success": False,
                        "error": f"Invalid value for {field}: expected {low}-{high}"
                    }), 400
                row.append(val)
            else:
                row.append(float(data[field]))

        sample = pd.DataFrame([row], columns=FEATURE_COLUMNS)
        prediction = int(model.predict(sample)[0])

        return jsonify({
            "success": True,
            "irrigation_need": IRRIGATION_MAP[prediction]
        })
    except (ValueError, TypeError) as e:
        return jsonify({"success": False, "error": f"Invalid input: {str(e)}"}), 400
    except Exception:
        return jsonify({"success": False, "error": "Irrigation prediction failed"}), 500


if __name__ == "__main__":
    debug_mode = os.getenv("FLASK_DEBUG", "false").lower() == "true"
    app.run(host="127.0.0.1", port=8003, debug=debug_mode)