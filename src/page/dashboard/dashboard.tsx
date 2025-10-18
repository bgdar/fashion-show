import { Navbar } from '../../components/navbar';
import Asisten from '../../components/asisten';
import Header from '../../components/header';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { ChartBarIcon , ClockIcon } from '@heroicons/react/24/outline';

import { api } from '../../api/api';
import { useEffect, useState } from 'react';


// dummy jika tidak tidak di jalanakn backEnd
const dummysalesData = [
  { day: "Sen", sales: 250000 },
  { day: "Sel", sales: 200000 },
  { day: "Rab", sales: 300000 },
  { day: "Kam", sales: 280000 },
  { day: "Jum", sales: 400000 },
  { day: "Sab", sales: 380000 },
  { day: "Min", sales: 320000 },
];
const dummyDataTopProduct = [
   { name: "Kaos polos oversized", sales: 24 },
  { name: "Kemeja flanel pria", sales: 18 },
  { name: "Sandal casual pria", sales: 14 },
  { name: "Topi baseball", sales: 12 },
  { name: "Bucket hat", sales: 9 },
]


/**
 * Dashboard component
 * @returns JSX.Element
 */
const Dashboard = () => {

//    type DataProps = {
//   sales: { day: string; sales: number }[];
//   products: { name: string; stock: number; incoming: number; status: "Warning" | "Alert" }[];
//   topProducts: { name: string; sales: number }[];
//   activities: { id: number; color: string; text: string; time: string }[];
// };

  const [dataProduct,setDataProduct] = useState<{ name: string;stock: number;incoming: number;status: "warning" | "alert" }[]>([]);
  const [dataSales,setDataSeles] = useState([]);
  const [dataActivities,setDataActivities] = useState < { id: number; status : string; text: string; time: string; }[]>([]);
  const [dataTopProduct,setDataTopProduct] = useState([]);

useEffect(()=>{
  api.get("/")
  .then((res )=>{
      // setData(res.data)
      console.info("status  : " , res.data)
        const data = res.data
          setDataProduct(data["data_produk"])
          setDataSeles(data["data_seles"])
          setDataTopProduct(data["data_top_produk"])
          setDataActivities(data["data_activities"])
    })
  .catch((e)=>{
      console.error("terjadi error : ",e)
    })

},[])


  return (
    <main className='flex  gap-2'>
      <Navbar />
      {/* bagian isi ini handle agar bisa di scroll */}
  <div className="p-4 space-y-6  w-full overflow-y-auto ">
     <Header judul="Dashboard" />
      {/* Tabs */}
      <div className="flex gap-2 border-b">
        <button className="px-4 py-2 text-sm font-medium border-b-2 border-teal-500 text-teal-600">
          Hari Ini
        </button>
        <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-primary">
          7 Hari
        </button>
        <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-primary">
          Bulan Ini
        </button>
      </div>
      {/* Statistik start*/}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-cardAtauPanel rounded-xl shadow">
          <p className="text-gray-500 text-sm">Omzet Hari Ini</p>
          <h2 className="text-2xl font-bold">Rp 320.000</h2>
          <p className="text-primary text-sm">+12% vs kemarin</p>
        </div>
        <div className="p-4 bg-cardAtauPanel rounded-xl shadow">
          <p className="text-gray-500 text-sm">Transaksi Hari Ini</p>
          <h2 className="text-2xl font-bold">9</h2>
          <p className="text-primary  text-sm">+2 transaksi</p>
        </div>
      </div>

    {/* Statistik end*/}
<section id="chard" className=' grid grid-cols-1 md:grid-cols-2 gap-2'>

      {/* Grafik */}
      <div className="p-4 bg-cardAtauPanel rounded-xl shadow">
        <h3 className="font-semibold mb-4">Penjualan 7 Hari Terakhir</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={dataSales.length != 0 ? dataSales : dummysalesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#057E7E"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart top products start*/}
       <div className=" bg-cardAtauPanel p-4 rounded-2xl shadow-md">
      <div className="flex items-center gap-2 mb-4">
        <ChartBarIcon className="w-6 h-6 text-primary" />
        <h2 className="text-lg font-semibold text-gray-800">
          Top 5 Produk Terlaris
        </h2>
      </div>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={  dataTopProduct.length != 0 ?  dataTopProduct  : dummyDataTopProduct}
            layout="vertical"
            margin={{ top: 10, right: 30, left: 100, bottom: 10 }}
          >
            <XAxis type="number" />
            <YAxis type="category" dataKey="name" />
            <Tooltip />
            <Bar dataKey="sales" fill="#057e7e" radius={[0, 6, 6, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
      {/* Chart top products end*/}

   {/* Produk Hampir Habis start*/}
      <div className="p-4 bg-white rounded-xl shadow">
        <h3 className="font-semibold mb-4">Produk Hampir Habis</h3>
        <div className="space-y-3">
          { dataProduct.map((p, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-3 border rounded-lg"
            >
              <div>
                <p className="font-medium">{p.name}</p>
                <p className="text-sm text-gray-500">
                  Sisa: {p.stock} | Antarang: {p.incoming}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`px-2 py-1 text-xs rounded ${
                    p.status === "alert"
                      ? "bg-danger text-danger"
                      : "bg-warning text-warning"
                  }`}
                >
                  {p.status}
                </span>
                <button className="px-3 py-1 text-xs bg-primary text-white rounded hover:bg-teal-600">
                  Restok
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
          {/* Produk Hampir Habis start*/}

{/* grafict aktivitas start */}
<div className="bg-card p-4 rounded-xl shadow-sm">
      <h2 className="text-lg font-semibold mb-3">Aktivitas Terbaru</h2>
      <ul className="space-y-3">
        {dataActivities.map((item) => (
          <li key={item.id} className="flex items-start gap-3">
            {/* Status dot */}
            <span className={`w-3 h-3 rounded-full mt-1 ${item.status}`} />
            {/* Teks Aktivitas */}
            <div>
              <p className="text-sm text-white ">{item.text}</p>
              <div className="flex items-center text-xs text-gray-500 gap-1">
                <ClockIcon className="w-3 h-3" />
                {item.time}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
{/* grafict aktivitas end */}



      <Asisten />
    </section>
    </div>

    </main>
  );
};

export default Dashboard;
