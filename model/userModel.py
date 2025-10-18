from sqlalchemy.orm import mapper, Mapped, mapped_column
from typing import List, Dict

from config import DB as db


class User(db.Model):
    __tablename__ = "user"
    id: Mapped[int] = mapped_column(db.integer, primary_key=True)
    username: Mapped[str] = mapped_column(db.String(120), nullable=False)
    email: Mapped[str] = mapped_column(db.String(120), nullable=False)
    password: Mapped[str] = mapped_column(db.String(120), nullable=False)
