from config import DB as db
from sqlalchemy.orm import mapper, Mapped, mapped_column
from typing import List, Dict

# staticmethod : Fungsi ini tidak tergantung pada object (instance). jadi biasa di panggil langsung

class Product(db.Model):
    __tablename__ = "products"

    id: Mapped[int] = mapped_column(db.Integer, primary_key=True)
    name: Mapped[str] = mapped_column(db.String(120), nullable=False)
    description: Mapped[str] = mapped_column(db.Text, nullable=True)
    kategori: Mapped[str] = mapped_column(
        db.String(30), nullable=True
    )  # jenis produk fashion (baju, celana, dll)
    harga: Mapped[int] = mapped_column(db.Integer, nullable=False)  # harga produk
    stok: Mapped[int] = mapped_column(db.Integer, nullable=False)  # stok awal
    ambang_stok: Mapped[int] = mapped_column(
        db.Integer, nullable=True
    )  # batas minimum stok

    sku: Mapped[str] = mapped_column(db.String(30), nullable=True)
    img: Mapped[str] = mapped_column(
        db.String(255), nullable=True
    )  # path / URL gambar produk
    created_at: Mapped[str] = mapped_column(
        db.DateTime, server_default=db.func.now()
    )  # otomatis ke isi untuk waktu saat di create
    update_at : Mapped[str] = mapped_column( 
        db.DateTime  , server_default= db.func.now() )

    # Relasi ke tabel lain
    trends = db.relationship(
        "ProductTrend", backref="product", lazy=True, cascade="all, delete-orphan"
    )
    competitors = db.relationship(
        "ProductCompetitor", backref="product", lazy=True, cascade="all, delete-orphan"
    )


class ProductTrend(db.Model):
    __tablename__ = "product_trends"

    id = db.Column(db.Integer, primary_key=True)
    product_id = db.Column(db.Integer, db.ForeignKey("products.id"), nullable=False)
    name = db.Column(db.String(50), nullable=False)
    value = db.Column(db.Integer, nullable=False)


class ProductCompetitor(db.Model):
    __tablename__ = "product_competitors"

    id = db.Column(db.Integer, primary_key=True)
    product_id = db.Column(db.Integer, db.ForeignKey("products.id"), nullable=False)
    name = db.Column(db.String(50), nullable=False)
    value = db.Column(db.Float, nullable=False)


# ==========================
#  Class Handler / Model Logic
# ==========================
class ProductModel:
    """
    Kelas ini untuk mengelola operasi CRUD pada Product dan relasinya.
    sebagai main Model
    """

    @staticmethod
    def create_product(
        name: str,
        harga: int,
        stok: str,
        description: str = None,
        kategori: str = None,
        ambang_stok: str = None,
        sku: str = None,
        img: str = None,
        trends: List[Dict[str, int | str]] = None,
        competitors: List[Dict[str, int | str]] = None,
    ):
        """
        Tambah produk baru beserta tren & harga kompetitornya.
        name : nama dari product
        description : description product
        trends : list daftar perkemabngan product di
        competitors : list daftar competitors dari product ini
        """
        product = Product(
            name=name,
            harga=harga,
            description=description,
            kategori=kategori,
            stok=stok,
            ambang_stok=ambang_stok,
            sku=sku,
            img=img,
        )
        # Tambahkan tren || competitors (jika ada) , setiap data dalam bentuk list
        if trends:
            product.trends = [
                ProductTrend(name=t["name"], value=t["value"]) for t in trends
            ]
        if competitors:
            product.competitors = [
                ProductCompetitor(name=c["name"], value=c["value"]) for c in competitors
            ]

        db.session.add(product)
        db.session.commit()
        return product

    @staticmethod
    def get_all_products() -> List[Product]:
        """Ambil semua produk dengan relasinya."""
        return Product.query.all()

    @staticmethod
    def get_all_top_product():
        """kembalikan total product model"""
        return ProductTrend.query.all()

    @staticmethod
    def get_product_by_id(product_id):
        """Ambil satu produk berdasarkan ID."""
        return Product.query.filter_by(id=product_id).first()

    @staticmethod
    def delete_product_by_id(product_id) -> bool:
        """Hapus produk beserta tren & kompetitornya."""
        product = Product.query.filter_by(id=product_id).first()
        if not product:
            return False
        db.session.delete(product)
        db.session.commit()
        return True

    @staticmethod
    def edit_product_by_name(name: str):
        """edit product berdasarkan nama yang di dapat"""
        product = Product.query.filter_by(name=name).first()
        print("test edit product")
        product.name = name
        db.session.add(product)
        db.session.commit()

    @staticmethod
    def add_trend(product_id, name, value):
        """Tambah tren permintaan baru ke produk tertentu."""
        trend = ProductTrend(product_id=product_id, name=name, value=value)
        db.session.add(trend)
        db.session.commit()
        return trend

    @staticmethod
    def add_competitor(product_id, name, value):
        """Tambah data harga kompetitor ke produk tertentu."""
        comp = ProductCompetitor(product_id=product_id, name=name, value=value)
        db.session.add(comp)
        db.session.commit()
        return comp
