from flask import Flask
from dotenv import load_dotenv
import os
from config import Config, DB

# page Api
from controller.dashboard import dashboard_bp
from controller.product import product_bp

# ai page
load_dotenv(os.path.join(os.path.dirname(__file__), ".env"))


def main() -> Flask:
    """main App"""
    app = Flask(__name__)
    # app.config.from_object(Config)
    app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv("DATABASE_URL")

    DB.init_app(app=app)

    # daftar blueprint untuk setipa controller
    app.register_blueprint(dashboard_bp)
    app.register_blueprint(product_bp)

    with app.app_context():
        DB.create_all()  # buat semua table jika belum ada

    return app


if __name__ == "__main__":
    app = main()
    app.run(debug=True, port=5005)
