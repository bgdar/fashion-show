import {
  ChartBarIcon,
  ArrowTrendingUpIcon,
  CurrencyDollarIcon,
  ShoppingBagIcon,
  CalendarDaysIcon,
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
  CartesianGrid,
} from "recharts";

import { Navbar } from "../../components/navbar";
import Header from "../../components/header";

const dataDummyPenjualan = [
  { bulan: "Jan", total: 2400 },
  { bulan: "Feb", total: 1398 },
  { bulan: "Mar", total: 9800 },
  { bulan: "Apr", total: 3908 },
  { bulan: "Mei", total: 4800 },
  { bulan: "Jun", total: 3800 },
];

const dataDummyPendapatan = [
  { nama: "Produk A", jumlah: 4000 },
  { nama: "Produk B", jumlah: 3000 },
  { nama: "Produk C", jumlah: 2000 },
  { nama: "Produk D", jumlah: 2780 },
];

const dataDummySatistik = [
          {
            icon: <ArrowTrendingUpIcon className="w-8 h-8 text-teal-700" />,
            label: "Total Penjualan",
            value: "1.230",
          },
          {
            icon: <CurrencyDollarIcon className="w-8 h-8 text-green-700" />,
            label: "Total Pendapatan",
            value: "Rp 87.540.000",
          },
          {
            icon: <ShoppingBagIcon className="w-8 h-8 text-blue-700" />,
            label: "Produk Terjual",
            value: "5.412",
          },
          {
            icon: <ChartBarIcon className="w-8 h-8 text-amber-700" />,
            label: "Rata-Rata / Bulan",
            value: "Rp 14.590.000",
          },
        ]


const Laporan = () => {
  return (
    <div className=" flex space-y-6">

<Navbar/>
        <div className="h-full w-full overflow-y-auto ">
     
        <Header judul="Laporan" />

      {/* Statistik Ringkas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {dataDummySatistik.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition"
          >
            <div className="p-3 bg-teal-50 rounded-xl">{item.icon}</div>
            <div>
              <p className="text-sm text-gray-500">{item.label}</p>
              <h3 className="text-lg font-semibold text-gray-800">{item.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Chart Utama */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Grafik Penjualan */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <ArrowTrendingUpIcon className="w-5 h-5 text-teal-700" />
            Grafik Penjualan per Bulan
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={dataDummyPenjualan}>
              <XAxis dataKey="bulan" stroke="#9a9a9a" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="total"
                stroke="#057e7e"
                strokeWidth={3}
                dot={{ r: 4, fill: "#057e7e" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Grafik Pendapatan */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <CurrencyDollarIcon className="w-5 h-5 text-teal-700" />
            Grafik Pendapatan per Produk
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={dataDummyPendapatan}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="nama" stroke="#9a9a9a" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="jumlah" fill="#1E40AF" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-gray-400 pt-4 border-t">
        <p>© 2025 Zero Dashboard — Halaman Laporan</p>
      </div>
    </div>
           
        </div>
  );
};

export default Laporan;
