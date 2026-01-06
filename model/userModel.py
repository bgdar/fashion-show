from sqlalchemy.orm import mapper, Mapped, mapped_column
from typing import List, Dict

from config import DB as db


class User(db.Model):
    __tablename__ = "user"
    id: Mapped[int] = mapped_column(db.integer, primary_key=True)
    username: Mapped[str] = mapped_column(db.String(120), nullable=False)
    email: Mapped[str] = mapped_column(db.String(120), nullable=False)
    password: Mapped[str] = mapped_column(db.String(120), nullable=False
                                          )




class UserModel():

    @staticmethod
    def cek_user(username:str) -> bool :
        # tapi ini data di kembalikan dalam bentuk apa wkwkww
        user = User.query.filter_by(username=username).first()
        return True if user.username else False

    @staticmethod
    def create_user(username : str , email : str , password : str) :
        """ tambah user baru"""
        user = User(
            username=username,
            password = password,
            email = email
        )
        db.session.add(user)
        db.session.commit()
        


