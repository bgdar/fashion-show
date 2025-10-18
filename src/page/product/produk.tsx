import { Navbar } from "../../components/navbar";

import { Link } from "react-router";

import {
  TagIcon,
  // ChartBarIcon,
  // CubeIcon,
  // ShoppingCartIcon,
} from "@heroicons/react/24/outline";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import Header from "../../components/header";

import { api } from "../../api/api";
import { useEffect, useState } from "react";

const dataDummytrenPermintaan : {name  : string , value : number}[]  = [
  { name: "6 Mei", value: 20 },
  { name: "13 Mei", value: 30 },
  { name: "20 Mei", value: 40 },
  { name: "27 Mei", value: 50 },
  { name: "3 Jun", value: 60 },
];

const dataDummyhargaKompetitor : {name  : string , value : number}[] = [
  { name: "Shopee", value: 75 },
  { name: "Tokopedia", value: 90 },
  { name: "Lazada", value: 65 },
  { name: "Offline", value: 95 },
];


// interface typeDataDummy {
//     product : string ,
//     barkot : string ,
//     harga : number ,
//     stok : number , 
//     ambang : number ,
//     status : string ,
//     katagoty : boolean ,
    
// }
/**
 * halaman product untuk menampilkan detail product
 * @returns element page product
 */
const Produk =  ()=>{ 

  const [hargaKompetitor , setHargakompetitor] = useState<{name : string , value : number}[]>([]);
  const [trenPermintaan , setTrenPermintaan] = useState<{name : string , value : number}[]>([]);
  const [ produk , setProduk] = useState<{name : string , create_at : string ,description : string}[]>([])

  const [stepStart , setStapeStart] = useState<number>(0)
  const [stepEnd , setStapeEnd] = useState<number>(5)


  const handleNextProduct = ()=>{
    setStapeStart(prev => prev + 5)
    setStapeEnd(prev => prev + 5)
  } 
  const handlePrevProduct = ()=>{
    setStapeStart(prev => prev - 5)
    setStapeEnd(prev => prev - 5)
  }

  useEffect(()=>{

    api.get("/produk").then((res)=>{
      const data = res.data;
        setHargakompetitor(data["harga_kompetitor"]);
      setTrenPermintaan(data["tren_permintaan"]);
      setProduk(data["produk"])
    })
  },[])


    return (
        <div className="flex  bg-white h-screen w-screen">
          <Navbar />
          <div className="w-full overflow-y-auto p-5 space-y-6">
<Header judul="Produk" />
      <div className="flex justify-between items-center mb-6">
        <div>
          <span className="px-2 py-1 text-xs bg-warning text-yellow-700 rounded-md">
            Low Stock
          </span>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-primary text-white rounded-lg">
            Terapkan Rekomendasi
          </button>
          <button className="px-4 py-2 bg-white border rounded-lg">Bagikan</button>
          <button className="px-4 py-2 bg-white border rounded-lg">Export</button>

            <Link to={"/produk/add"} className="px-4 py-2 bg-white border rounded-lg">
            add
            </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="p-4 bg-white rounded-xl shadow">
          <p className="text-gray-500">Permintaan (30 hari)</p>
          <h2 className="text-lg font-bold">30 hari (Aceh)</h2>
        </div>
        <div className="p-4 bg-white rounded-xl shadow">
          <p className="text-gray-500">Harga Kompetitor</p>
          <h2 className="text-lg font-bold">Rp 75k - 95k</h2>
        </div>
        <div className="p-4 bg-white rounded-xl shadow">
          <p className="text-gray-500">Warna & Ukuran Terlaris</p>
          <h2 className="text-lg font-bold">Hitam 38% - M 34%</h2>
        </div>
        <div className="p-4 bg-white rounded-xl shadow">
          <p className="text-gray-500">Channel Terbaik</p>
          <h2 className="text-lg font-bold">IG Shop 45% - Offline 35%</h2>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Line Chart */}
        <div className="p-4 bg-white rounded-xl shadow">
          <h3 className="mb-4 font-semibold">Tren Permintaan Lokal</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={trenPermintaan.length != 0 ? trenPermintaan : dataDummytrenPermintaan}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#14B8A6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="p-4 bg-white rounded-xl shadow">
          <h3 className="mb-4 font-semibold">Prediksi Harga Kompetitor</h3>
          <ResponsiveContainer  height={200}>
            <BarChart data={hargaKompetitor.length != 0 ? hargaKompetitor : dataDummyhargaKompetitor}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#14B8A6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

        <div>
          <div>Product</div>
 {
            // tampil 5 5 bijik
            produk.slice(stepStart,stepEnd).map((prd)=>{
              return (
                <div className="flex justify-center items-center p-2">
                  <p className="text-sm ">{prd.name}</p>
                  <p>{prd.create_at}</p>

                  <div className="flex justify-center items-center gap-3 p-2 ">
                    <Link className="bg-secondary" to={"produk/edit"}>Edit</Link>

                  </div>

                </div>
              )

            })
          }
          <div className="flex justify-between gap-5">
            <button className="p-2 bg-primary text-white rounded-sm shadow-current" onClick={handleNextProduct} >next</button>
            <button className="p-2 bg-secondary text-white rounded-sm shadow-current" onClick={handlePrevProduct} >prev</button>
          </div>
          
        </div>

      {/* Inventori + Warna */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="p-4 bg-white rounded-xl shadow">
          <h3 className="mb-4 font-semibold">Aksi Inventori</h3>
          <ul className="space-y-2">
            <li className="flex justify-between">
              <span>Kaos Basic Hitam - L</span>
              <span className="text-yellow-600">Low Stock</span>
            </li>
            <li className="flex justify-between">
              <span>Putih - M</span>
              <span className="text-green-600">Tersedia</span>
            </li>
          </ul>
        </div>
        <div className="p-4 bg-white rounded-xl shadow">
          <h3 className="mb-4 font-semibold">Preferensi Warna</h3>
          <div className="mb-2">
            <p>Hitam (38%)</p>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-teal-600 h-2 rounded-full w-[38%]" />
            </div>
          </div>
          <div className="mb-2">
            <p>Putih (29%)</p>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-teal-400 h-2 rounded-full w-[29%]" />
            </div>
          </div>
          <div className="mb-2">
            <p>Navy (19%)</p>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full w-[19%]" />
            </div>
          </div>
        </div>
      </div>

      {/* Risiko & Kata Kunci */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-4 bg-white rounded-xl shadow">
          <h3 className="mb-4 font-semibold">Risiko & Anomali</h3>
          <p className="text-warning"> Potensi harga tidak stabil</p>
          <p className="text-danger"> Kenaikan tren refund terdeteksi</p>
        </div>

        <div className="p-4 bg-white rounded-xl shadow">
          <h3 className="mb-4 font-semibold flex items-center gap-2">
            <TagIcon className="h-5 w-5 text-gray-600" /> Kata Kunci & Hashtag
          </h3>
          <div className="flex flex-wrap gap-2 mt-2">
            <span className="px-3 py-1  bg-primary rounded-full text-sm">
              #kaos
            </span>
            <span className="px-3 py-1  bg-primary rounded-full text-sm">
              #oversize
            </span>
            <span className="px-3 py-1 bg-primary rounded-full text-sm">
              #fashion
            </span>
            <span className="px-3 py-1  bg-primary rounded-full text-sm">
              #ootd
            </span>
          </div>
        </div>
      </div>
    </div>
              </div>

    )
}



export default Produk;
