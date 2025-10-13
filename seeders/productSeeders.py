# from app import db, ProductModel, ProductTrend, ProductCompetitor
from model.modelProduct import ProductModel
from typing import List, Dict


def CretateProductSeeder():
    # Tambah tren permintaan
    trents: List[Dict[str, int | str]] = [
        {"name": "13 mei", "value": 20},
        {"name": "23 juni", "value": 50},
        {"name": "10 maret", "value": 10},
        {"name": "13 mei", "value": 20},
        {"name": "13 mei", "value": 20},
        {"name": "13 mei", "value": 20},
    ]

    # Tambah harga kompetitor
    product_competitors: List[Dict[str, int | str]] = [
        {"name": "Shopee", "value": 75},
        {"name": "Tokopedia", "value": 90},
        {"name": "Lazada", "value": 65},
        {"name": "Offline", "value": 95},
        {"name": "Offline", "value": 95},
        {"name": "Offline", "value": 95},
    ]
    ProductModel.create_product(
        name="kaos jamal",
        description="ini kaos yang abang jamal pakek",
        trends=trents,
        competitors=product_competitors,
    )
