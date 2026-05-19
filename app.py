from flask import Flask, request, jsonify

app = Flask(__name__)

high_scores = []

@app.route("/submit_score", methods=["POST"])
def submit_score():
    data = request.json
    high_scores.append(data["score"])
    high_scores.sort(reverse=True)

    return jsonify({
        "message": "Score submitted!",
        "high_scores": high_scores
    })

@app.route("/get_scores", methods=["GET"])
def get_scores():
    return jsonify({
        "high_scores": high_scores
    })

if __name__ == "__main__":
    app.run(debug=True)