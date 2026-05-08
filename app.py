from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return jsonify({"message": "Stock Trading Simulator API Running"})

@app.route("/stocks")
def stocks():
    data = [
        {"name":"Apple","symbol":"AAPL","price":"192"},
        {"name":"Tesla","symbol":"TSLA","price":"240"},
        {"name":"NVIDIA","symbol":"NVDA","price":"120"}
    ]
    return jsonify(data)

if __name__ == "__main__":
    app.run(debug=True)