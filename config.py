import os
from flask_sqlalchemy import SQLAlchemy

# BASE_DIR = os.path.abspath(os.path.dirname(__file__))


DB = SQLAlchemy()


class Config:
    # ambil dan .env
    SQLALCHEMY_DATABASE_URI = os.getenv("DATABASE_URL")
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    # SECRET_KEY = "supersecretkey"
