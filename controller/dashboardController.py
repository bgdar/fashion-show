from flask import Flask, Blueprint, jsonify
from typing import Dict

# seeder
from seeders.productSeeders import CretateProductSeeder

dashboard_bp: Flask = Blueprint("dashboard", __name__, url_prefix="/")


@dashboard_bp.route("/")
def dashboard():

    # seeder saat pertama load
    CretateProductSeeder()

    top_product: list(dict[str]) = [
        {"name": "Kaos polos oversized", "sales": 24},
        {"name": "Kemeja flanel pria", "sales": 18},
    ]
    data: Dict[str] = {
        "top_product": top_product,
        "exmaple :": "asas",
    }

    # kirim key ke user
    return jsonify(*data)


# @dashboard_bp.route("tuto/",methods=["GET","POST"])
# def tutor_page() :
#     '''Url /tuto -> untuk halaman uatama , dapatkan data dari user untuk generate dashboard'''
#
