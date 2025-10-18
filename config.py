from flask import Flask
from flask_sqlalchemy import SQLAlchemy
import os
from flask_cors import CORS

# BASE_DIR = os.path.abspath(os.path.dirname(__file__))


DB: SQLAlchemy = SQLAlchemy()


def Config(app: Flask):
    """inisialiasi dan config app"""

    # izinkan origin ke port front ini
    CORS(app=app, origins=["http://localhost:5173", "http://127.0.0.1:5173"])
    # inisialiasi database dulu
    app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv("DATABASE_URL")
    # baru ini database  ke app nya
    DB.init_app(app=app)
