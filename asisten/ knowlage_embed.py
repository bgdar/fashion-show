import pandas as pd
from sentence_transformers import SentenceTransformer
import mysql.connector


class Knowlage:
    def __init__(self):
        # model yang di dowload
        self.embeded = SentenceTransformer("BAAI/bge-m3")
        self.db = mysql.connector.connect(
            host="gateway01.ap-southeast-1.prod.aws.tidbcloud.com",
            port=4000,
            user="J9T5Po4eFtxnUXi.root",
            password="0kYfgZjqVUJwmh9a",
            database="feshionshow",
            ssl_ca="/etc/ssl/certs/ca-certificates.crt",
            ssl_verify_cert=True,
            ssl_verify_identity=True,
        )
        self.curor = self.db.cursor()
        self.df = pd.read_csv("data_knowlage.csv")

    def insert_to_database(self):
        for index, row in self.df.iterrows():
            text: str = str(row["question"]) + " " + str(row["answer"])
            # simpan to database
            try:
                embeding_list = self.embeded.encode(text)
                print("Embeding list hasil : ", embeding_list)
                # database yang di gunakan ada lah "document"
                sql_query: str = """
                    INSERT INTO document (text,embedding)  VALUES (%s,%s)
                """
                self.curor.execute(sql_query)
            except Exception as e:
                print("terjadi error saat insert to database", e)
        self.db.commit()
        self.db.close()
