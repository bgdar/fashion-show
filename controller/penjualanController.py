from flask import jsonify, Blueprint, request, Flask

penjualan_bp = Blueprint("penjualan", __name__, url_prefix="/penjualan")


@penjualan_bp.route("/")
def index():
    "Api index penjualan"
    return jsonify({"hey": "welcome penjualan"})
