from config import DB as db
from datetime import time
from sqlalchemy.orm import mapper, Mapped, mapped_column


class Dataomzet(db.Model):
    """
    DataomzetPerHari  yang terjadi dalam hitungan hari
    """

    __tablename__ = "dataomzet"
    id: Mapped[int] = mapped_column(db.Integer, primary_key=True)
    day: Mapped[time] = mapped_column(db.Time, nullable=False)


class PenjualanModel:
    """
    Kelas ini untuk perantara pada table table file modelPenjualan.py ini dan relasinya.
    """
