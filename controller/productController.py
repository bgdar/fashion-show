from model.modelProduct import ProductModel
from flask import Flask, jsonify, Blueprint, request, Response

product_bp: Flask = Blueprint("product", __name__, url_prefix="/prefix")


@product_bp.route("/product", methods=["POST", "GET"])
def dashboard():
    if request.method == "GET":

        all_product = ProductModel.get_all_products()
        # tren_permintaan =
        # prediksi_harga =
        data = {
            "example": "example",
        }
    return jsonify(*data)
