from flask import Flask, Blueprint, request


penjualan_bp: Flask = Blueprint("user", __name__, url_prefix="/user")

# @penjualan_bp.route("/",methods=["GET"])
# def index() :
#     return
# @penjualan_bp.route("/signIn",methods=[GET])
# def signIn() :
#     if request.method == "POST":
#
