
from flask import Flask, request, jsonify
from flask_cors import CORS
from urllib.parse import urlparse
import re

app = Flask(__name__)
CORS(app)

def analyze_url(url):

    try:
        parsed = urlparse(url)

        domain = parsed.hostname

        if not domain:
            return {
                "status": "Invalid",
                "risk_score": 100,
                "message": "Invalid website address"
            }

        risk_score = 0
        reasons = []

        # Check HTTPS
        if parsed.scheme != "https":
            risk_score += 20
            reasons.append("Website does not use HTTPS")

        # Check suspicious URL patterns
        suspicious_words = [
            "login", "verify", "update",
            "free", "gift", "prize",
            "claim", "banking", "urgent"
        ]

        for word in suspicious_words:
            if word in url.lower():
                risk_score += 10
                reasons.append(
                    f"Suspicious keyword detected: {word}"
                )

        # Check IP address instead of domain
        if re.match(r"^\d{1,3}(\.\d{1,3}){3}$", domain):
            risk_score += 30
            reasons.append("Website uses an IP address")

        # Limit score
        risk_score = min(risk_score, 100)

        if risk_score >= 60:
            status = "Dangerous"
        elif risk_score >= 30:
            status = "Suspicious"
        else:
            status = "Low Risk"

        return {
            "status": status,
            "risk_score": risk_score,
            "domain": domain,
            "reasons": reasons
        }

    except Exception:
        return {
            "status": "Error",
            "risk_score": 100,
            "message": "Unable to analyse URL"
        }


@app.route("/scan", methods=["POST"])
def scan_website():

    data = request.get_json(silent=True) or {}
    url = data.get("url", "").strip()

    if not url:
        return jsonify({
            "error": "URL is required"
        }), 400

    if not url.startswith(("http://", "https://")):
        url = "https://" + url

    result = analyze_url(url)

    return jsonify(result)


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "VERA Backend is running"
    })


if __name__ == "__main__":
    app.run(debug=True, port=5000)
