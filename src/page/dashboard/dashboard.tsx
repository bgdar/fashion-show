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



const dummysalesData = [
  { day: "Sen", sales: 250000 },
  { day: "Sel", sales: 200000 },
  { day: "Rab", sales: 300000 },
  { day: "Kam", sales: 280000 },
  { day: "Jum", sales: 400000 },
  { day: "Sab", sales: 380000 },
  { day: "Min", sales: 320000 },
];

type Product = {
  name: string;
  stock: number;
  incoming: number;
  status: "Warning" | "Alert";
};
const dummyDataProduct: Product[] = [
  { name: "Brownies Cokelat", stock: 3, incoming: 5, status: "Warning" },
  { name: "Telur", stock: 0, incoming: 12, status: "Alert" },
  { name: "Tepung", stock: 12, incoming: 2, status: "Warning" },
];

const dummyDataTopProduct = [
   { name: "Kaos polos oversized", sales: 24 },
  { name: "Kemeja flanel pria", sales: 18 },
  { name: "Sandal casual pria", sales: 14 },
  { name: "Topi baseball", sales: 12 },
  { name: "Bucket hat", sales: 9 },
]


const dummyDataActivities : { id: number; color: string; text: string; time: string; }[] = [
  {
    id: 1,
    color: "bg-red-500",
    text: "Produk dihapus Jaket Bomber",
    time: "2 menit yang lalu",
  },
  {
    id: 2,
    color: "bg-yellow-500",
    text: "Stok dikurangi Kemeja Formal -10",
    time: "5 menit yang lalu",
  },
  {
    id: 3,
    color: "bg-green-500",
    text: "Stok ditambahkan Kemeja Formal +10",
    time: "6 menit yang lalu",
  },
  {
    id: 4,
    color: "bg-green-500",
    text: "Produk baru ditambahkan: Jaket Denim",
    time: "1 jam yang lalu",
  },
  {
    id: 5,
    color: "bg-green-500",
    text: "Stok diperbarui Hijab Voal +20",
    time: "5 jam yang lalu",
  },
]
/**
 * Dashboard component
 * @returns JSX.Element
 */
const Dashboard = () => {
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
            <LineChart data={dummysalesData}>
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
            data={dummyDataTopProduct}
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
          {dummyDataProduct.map((p, i) => (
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
                    p.status === "Alert"
                      ? "bg-red-100 text-red-600"
                      : "bg-yellow-100 text-yellow-600"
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
        {dummyDataActivities.map((item) => (
          <li key={item.id} className="flex items-start gap-3">
            {/* Status dot */}
            <span className={`w-3 h-3 rounded-full mt-1 ${item.color}`} />
            {/* Teks Aktivitas */}
            <div>
              <p className="text-sm text-gray-800">{item.text}</p>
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
