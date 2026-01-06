# feshion show

### tech stack `Back`

<p align="center">
  <a href="https://skillicons.dev">
    <img src="https://skillicons.dev/icons?i=python,flask,sqlite,mysql,typescript,react,&perline=3" />
  </a>
  <br />
  <!-- Tambahan ikon khusus (belum tersedia di skillicons.dev) -->
  <img src="https://img.shields.io/badge/ORM-SQLAlchemy-red?style=for-the-badge&logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/TymiDB-custom-blue?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Ollama-AI-black?style=for-the-badge" />
</p>

- `flask` : untuk APi di sisi backEnd
- `flask_sqlalchemy` = di bangun di atas Sqlalchemy untuk **ORM** , mempermudah koneksi ke database -> mysql
- `flask-cors` : untuk CORS agar **Front** tidak ke block saat berbagi request
- `pymysql` : driver untuk koneksi ke mysql
- `cryptography` : karena pymysql butuh cryptography untuk coneksi ke db mysql ( yang di autentikasi di dalam container)
- `mysql` : database (from **docker** )
  untuk di pindahkan nantiknya , cukup bakup ke file bakup.sql
- `ollama` : mengelola Ai
- `sentence-transformers` : untuk mengelola text menjadi vector
- `mysql-connector-python` : konesi yang akan di gunakan ke tydb
- `pandas` : untuk mengelola data untuk bot ai belajar (csv)

**Other**

- `uv` : packager manager di proyek ini
- `python (3.13)` : veri python untuk backEnd

### AI (route APi yang berbeda untuk menangani enpoint)

### Route | API

- `/` : dashboard 2. `/tutor` : halaman utama saat user pertama kali login , dan butuh tutorial
- `/produk` : product
  1. `/produk/edit` : halaman edit product

### Docker

setup setup docker yang di gunakan di project ini

```bash
# menjalanakan conatiner untuk database mysql
docker compose up -d
# cek containern
docker ps

# execusi shell mysql
docker exec -it mysql_container mysql -u dar -p

# export ke file untuk di gunakan di mysql lain , di host :
docker exec -i mysql_container \
  mysqldump -u dar -dar123 feshionshow > backup_feshionshow.sql

```

### Ai
> model yang akan di gunakna adalah  **`gemma2:2b`** ( multi language tapi saya khususkan ke bahasa indonesia dan ringan untuk umkm feshion)  
    mungkin untuk teting aja dulu , nantik jika bahasa terlalu kaku maka saya ganti ke `Bahasa-4B-Chat` 
- `tydb` : untuk training ai dan simpna data secara cloud
