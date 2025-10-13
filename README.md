# feshion show

### tech stack `Back`

- `flask` : untuk APi di sisi backEnd
- `flask_sqlalchemy` = di bangun di atas Sqlalchemy untuk **ORM** , mempermudah koneksi ke database -> mysql
- `pymysql` : driver untuk koneksi ke mysql
- `cryptography` : karena pymysql butuh cryptography untuk coneksi ke db mysql ( yang di autentikasi di dalam container)
- `mysql` : database (from **docker** )
  untuk di pindahkan nantiknya , cukup bakup ke file bakup.sql

**Other**

- `uv` : packager manager di proyek ini
- `python (3.13)` : veri python untuk backEnd

### AI (route APi yang berbeda untuk menangani enpoint)

### Route | API
-   `/`                   : dashboard 
    2. `/tutor`          : halaman utama saat user pertama kali login , dan butuh tutorial
-   `/product`           : product 
    1. `/product/edit`   : halaman edit product

### Docker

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

my token -> google studio ai (gemini) :
Ai ke : AIzaSyBftBfRRptb7F1XvyY73dLSTO3D_d_ywjA
