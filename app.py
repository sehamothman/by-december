"""By December: serves the website and stores shared boards."""

import json
import os
import secrets
import sqlite3
from contextlib import closing
from pathlib import Path

from flask import Flask, abort, jsonify, request

BASE = Path(__file__).parent
THEMES = {"sticker", "dreamy", "minimal", "bold", "luxe", "nature", "ocean"}
SIZES = {"phone", "desktop", "poster"}


def clean_board(data):
    """Return a safe copy of a board, or raise ValueError."""
    if not isinstance(data, dict):
        raise ValueError("The board must be a JSON object.")
    goals, title = data.get("goals"), data.get("title", "")
    if not isinstance(goals, str) or not goals.strip() or len(goals) > 1500:
        raise ValueError("Goals must be 1 to 1500 characters of text.")
    if not isinstance(title, str) or len(title) > 40:
        raise ValueError("The title must be at most 40 characters of text.")
    if data.get("theme") not in THEMES or data.get("size") not in SIZES:
        raise ValueError("Unknown theme or size.")
    seed = data.get("seed", 7)
    if type(seed) is not int or not 7 <= seed < 1_000_000:
        raise ValueError("Invalid seed.")
    pick, done = data.get("pick", {}), data.get("done", {})
    if not isinstance(pick, dict) or not isinstance(done, dict):
        raise ValueError("Invalid pictures or progress.")
    return {
        "goals": goals,
        "title": title,
        "theme": data["theme"],
        "size": data["size"],
        "seed": seed,
        "pick": {k: v for k, v in pick.items() if isinstance(v, str)},
        "done": {k: True for k, v in done.items() if v is True},
    }


def create_app(database=None):
    app = Flask(__name__, static_folder="static", static_url_path="")
    app.config["MAX_CONTENT_LENGTH"] = 16 * 1024
    database = str(database or os.environ.get("DATABASE", BASE / "boards.db"))

    def connect():
        return closing(sqlite3.connect(database))

    with connect() as db, db:
        db.execute(
            "CREATE TABLE IF NOT EXISTS boards ("
            "id TEXT PRIMARY KEY, data TEXT NOT NULL, "
            "created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)"
        )

    @app.get("/")
    def home():
        return app.send_static_file("index.html")

    @app.get("/api/health")
    def health():
        return jsonify(status="ok")

    @app.post("/api/boards")
    def create_board():
        try:
            board = clean_board(request.get_json(silent=True))
        except (TypeError, ValueError) as error:
            return jsonify(error=str(error)), 400
        board_id = secrets.token_urlsafe(9)
        with connect() as db, db:
            db.execute(
                "INSERT INTO boards (id, data) VALUES (?, ?)",
                (board_id, json.dumps(board)),
            )
        return jsonify(id=board_id), 201

    @app.get("/api/boards/<board_id>")
    def get_board(board_id):
        with connect() as db:
            row = db.execute("SELECT data FROM boards WHERE id = ?", (board_id,)).fetchone()
        if row is None:
            abort(404)
        return jsonify(json.loads(row[0]))

    return app


if __name__ == "__main__":
    create_app().run(port=int(os.environ.get("PORT", 5000)))
