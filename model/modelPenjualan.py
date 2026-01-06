from config import DB as db
from datetime import time
from sqlalchemy.orm import mapper, Mapped, mapped_column

from typing import List


class Dataomzet(db.Model):
    """
    DataomzetPerHari  yang terjadi dalam hitungan hari
    """

    __tablename__ = "dataomzet"
    id: Mapped[int] = mapped_column(db.Integer, primary_key=True)
    day: Mapped[time] = mapped_column(db.Time, nullable=False)


class Sales(db.Model):
    """
    Kelas ini untuk perantara pada table table file modelPenjualan.py ini dan relasinya.
    """
    id: Mapped[int] = mapped_column(db.Integer, primary_key=True, autoincrement=True)
    day: Mapped[str] = mapped_column(db.String, nullable=False)
    sales: Mapped[int] = mapped_column(db.Integer, nullable=False)


class PenjualanModel:
    @staticmethod
    def get_all_data_seles() -> List[Sales]:
        return Sales.query.all()
