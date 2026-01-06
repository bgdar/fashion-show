# handle coneksi atau furtune di sini

from flask import Flask, jsonify, Blueprint, request, Response
from asisten.asisten import Asisten

asisten_bp = Blueprint("asisten", __name__, url_prefix="/ai")


@asisten_bp.route("/")
def index():
    return jsonify({"hey": "ini halaman untuk AI Asisten "})


@asisten_bp.route("/chat<string:message>", methods=["POST"])
def chat(message):
    if request.method == "POST":
        print("mesage get : ", message)
