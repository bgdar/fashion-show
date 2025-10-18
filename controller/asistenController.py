# handle coneksi atau furtune di sini

from flask import Flask, jsonify, Blueprint, request, Response

asisten_bp = Blueprint("asisten", __name__, url_prefix="/ai")


@asisten_bp.route("/")
def index():
    return jsonify({"hey": "ini halaman untuk AI Asisten "})
