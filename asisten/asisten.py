# hnalde data yang ajan di pelajari oleh ai nya
import json
import pandas
import mysql.connector
from typing import Dict, List
from sentence_transformers import SentenceTransformer
import ollama


class Asisten:
    """asisten utaman dari Ai ( fortune )"""

    __OLLAMA_HOST: str = "http://127.0.0.1:11434" # perhatikan arah path untuk Ollama host 
    __OLLAMA_MODEL: str = "gemma2:2b"

    def __init__(self):
        # my tydb Cluster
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
        self.cursor = self.db.cursor()

        self.embedder= SentenceTransformer("BAAI/bge-m3")
        # agent
        self.llm_agen = ollama.Client(host=self.__OLLAMA_HOST)

    def _search_document(self, database, query, k_top: int = 5) -> List[Dict[str, str]]:
        """serach document dari database (tydb )"""
        result: List[Dict[str, str]] = []
        query_embbeding_list = self.embedder.encode(query).tolist()
        # ubah ke string untuk di simpan ke database
        query_embbeding_str = json.dump(query_embbeding_list)

        sql_query: str = """
            SELECT text , vec_consine_distence(embedding,%s) AS distance 
			FROM document
			ORDER BY distance ASC
			LIMIT {k_top}
        """
        self.cursor.execute(sql_query, (query_embbeding_str,))
        search_result = self.cursor.fetchall()

        for result in search_result:
            text, distance = result
            result.append({"text": text, "distance": distance})
        return result

    def response_query(self, database, query) -> str:
        """mengembalikan hasil dari asisten"""
        retrieved_doc = self._search_document(database=database, query=query)
        # kirim retri doc ke agent
        context = "\n".join(doc["text"] for doc in retrieved_doc)
        prompt = f"Answar the following question based on the provided context {context} \n\nquestion :{query}"
        # kirim ke Agent menggunakan "ollama" dan dapatkan response
        response = self.llm_agen.chat(
            model=self.__OLLAMA_MODEL, messages=({"role": "user", "content": prompt})
        )
        print("response :",response)
        return response["message"]["content"]
