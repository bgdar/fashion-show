from model.modelProduct import ProductModel
from flask import Flask, jsonify, Blueprint, request, Response

produk_bp: Flask = Blueprint("produk", __name__, url_prefix="/produk")

from typing import List, Dict
from pathlib import Path
import os


@produk_bp.route("/", methods=["GET"])
def index():
    """Api utaman /produk"""
    if request.method == "POST":
        all_product = ProductModel.get_all_products()
        harga_kompetitor: List[Dict[str, int | str]] = [
            {"name": "Shopee", "value": 75},
            {"name": "Tokopedia", "value": 90},
            {"name": "Lazada", "value": 65},
            {"name": "Offline", "value": 95},
        ]
        tren_permintaan: List[Dict[str, int | str]] = [
            {"name": "6 Mei", "value": 20},
            {"name": "13 Mei", "value": 30},
            {"name": "20 Mei", "value": 40},
            {"name": "27 Mei", "value": 50},
            {"name": "3 Jun", "value": 60},
        ]
        data = {
            "product": all_product,
            "harga_kompetitor": harga_kompetitor,
            "tren_permintaan": tren_permintaan,
        }

        return jsonify(data)


@produk_bp.route("/add", methods=["POST"])
def product_add():
    if request == "POST":
        produck_name = request.form.get("namaProduk")
        kategori = request.form.get("kategori")
        harga = request.form.get("harga")
        stok = request.form.get("stok")
        ambang_stok = request.form.get("lowStok")
        deskripsi = request.form.get("deskripsi")
        # sku atau barcode , bisa di katakan code dari product ini
        sku = request.form.get("sku")

        img = request.files["img"]

        # simpan ke folder assert untuk saat ini (belum ada cloud)
        if img.filename == "":
            img = None
            print("Tidak ada file yang dipilih")

        # ambil path di atas folder "controller" yakni folder project ini
        folder_static = Path(__file__).resolve().parent

        file_path = os.path.join(folder_static, img.filename)
        img.save(file_path)

        print("add product : ", produck_name, kategori, harga, stok, ambang_stok, "dll")
        # simpan ke model
        ProductModel.create_product(
            name=produck_name,
            harga=harga,
            kategori=kategori,
            stok=stok,
            description=deskripsi,
            ambang_stok=ambang_stok,
            sku=sku,
            img=img,
        )


@produk_bp.route("/edit", methods=["PUT"])
def product_edit():
    if request.method == "POST" or "PUT":
        data = request.form.values()

        # tren_permintaan =
        # prediksi_harga =
        data = {
            "example": "example",
        }
    return jsonify(data)
