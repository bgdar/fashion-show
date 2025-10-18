from flask import Flask
from dotenv import load_dotenv
import os

from config import Config, DB

# page Api
from controller.dashboardController import dashboard_bp
from controller.productController import product_bp
from controller.penjualanController import penjualan_bp

from controller.userController import user_bp
from controller.asistenController import asisten_bp

load_dotenv(os.path.join(os.path.dirname(__file__), ".env"))


def main() -> Flask:
    """main App"""
    app = Flask(__name__, static_folder="static")

    Config(app=app)

    # daftar blueprint untuk setipa controller
    app.register_blueprint(dashboard_bp)

    app.register_blueprint(blueprint=user_bp)
    app.register_blueprint(blueprint=asisten_bp)

    app.register_blueprint(blueprint=product_bp)
    app.register_blueprint(blueprint=penjualan_bp)

    with app.app_context():
        DB.create_all()  # buat semua table jika belum ada

    return app


if __name__ == "__main__":
    app = main()
    app.run(debug=True, port=5005)
