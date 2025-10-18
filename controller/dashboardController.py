from flask import Flask, Blueprint, jsonify, request
from typing import Dict

# seeder
from seeders.productSeeders import CretateProductSeeder

dashboard_bp: Flask = Blueprint("dashboard", __name__, url_prefix="/")


@dashboard_bp.route("/", methods=["GET"])
def dashboard():

    # seeder saat pertama load
    # CretateProductSeeder()
    if request.method == "GET":
        data_activities = [
            {
                "id": 1,
                "status": "bg-denger",
                "text": "Produk dihapus Jaket Bomber",
                "time": "2 menit yang lalu",
            },
            {
                "id": 2,
                "status": "bg-warning",
                "text": "Stok dikurangi Kemeja Formal -10",
                "time": "5 menit yang lalu",
            },
            {
                "id": 3,
                "status": "bg-success",
                "text": "Stok ditambahkan Kemeja Formal +10",
                "time": "6 menit yang lalu",
            },
            {
                "id": 4,
                "status": "bg-success",
                "text": "Produk baru ditambahkan: Jaket Denim",
                "time": "1 jam yang lalu",
            },
            {
                "id": 5,
                "status": "bg-success",
                "text": "Stok diperbarui Hijab Voal +20",
                "time": "5 jam yang lalu",
            },
        ]
        data_top_product: list(dict[str]) = [
            {"name": "Kaos polos oversized", "sales": 24},
            {"name": "Kemeja flanel pria", "sales": 18},
        ]
        data_product = [
            {
                "name": "Brownies Cokelat",
                "stock": 3,
                "incoming": 5,
                "status": "Warning",
            },
            {"name": "Telur", "stock": 0, "incoming": 12, "status": "Alert"},
            {"name": "Tepung", "stock": 12, "incoming": 2, "status": "Warning"},
        ]
        data_seles = [
            {"day": "Sen", "sales": 250000},
            {"day": "Sel", "sales": 200000},
            {"day": "Rab", "sales": 300000},
            {"day": "Kam", "sales": 280000},
            {"day": "Jum", "sales": 400000},
            {"day": "Sab", "sales": 380000},
            {"day": "Min", "sales": 320000},
        ]

        data = {
            "data_seles": data_seles,
            "data_produk": data_product,
            "data_top_produk": data_top_product,
            "data_activities": data_activities,
        }
        # kirim key ke user
        return jsonify(data)


# @dashboard_bp.route("tuto/",methods=["GET","POST"])
# def tutor_page() :
#     '''Url /tuto -> untuk halaman uatama , dapatkan data dari user untuk generate dashboard'''
#
