from flask import Flask, Blueprint, request, jsonify


user_bp: Flask = Blueprint("user", __name__, url_prefix="/user")


@user_bp.route("/", methods=["GET"])
def index():
    """api index /user"""

    data_user = {"username": "bgdar", "email": "asas@j.com"}
    return jsonify(
        {
            "data_user": data_user,
        }
    )


@user_bp.route("/signIn", methods=["POST"])
def signIn():
    if request.method == "POST":
        data = request.form.to_dict()
        print("semua data yang di dapat : ", data)


@user_bp.route("/signUp", methods=["POST"])
def signUp():
    if request.method == "POST":
        data = request.form.to_dict()
        print("dta signUp :", data)
