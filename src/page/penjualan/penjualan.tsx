import Header from "../../components/header";
import { Navbar } from "../../components/navbar";

import {
  ChartBarIcon,
  ArrowPathIcon,
  CurrencyDollarIcon,
  ReceiptPercentIcon,
} from "@heroicons/react/24/outline";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  ResponsiveContainer,
} from "recharts";

const dummyDataomzetPerHari = [
  { name: "Sen", value: 120000 },
  { name: "Sel", value: 180000 },
  { name: "Rab", value: 200000 },
  { name: "Kam", value: 150000 },
  { name: "Jum", value: 300000 },
  { name: "Sab", value: 280000 },
  { name: "Min", value: 250000 },
];

const dummyDatametodePembayaran = [
  { name: "Transfer", value: 300 },
  { name: "QRIS", value: 200 },
  { name: "Cash", value: 100 },
];

const penjualanPerJam = Array.from({ length: 12 }, (_, i) => ({
  jam: `${i + 8}`,
  value: Math.floor(Math.random() * 50) + 10,
}));

const COLORS = ["#00C49F", "#0088FE", "#FFBB28"];

/**
 * 
 * @returns pagePenjualan
 */
const Penjualan  = ()=>{
return (
    <div className=" bg-white min-h-screen flex ">
        <Navbar/>
      {/* Header */}
      <div className="flex flex-col gap-3 p-2 max-h-screen overflow-y-auto w-full ">
      <Header judul="penjualan" />


      <div className="flex justify-between items-center mb-6">
        <button className="px-4 py-2 bg-primary text-white rounded-lg">
          Hari ini
        </button>
      </div>

      {/* Filter Section */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <button className="px-4 py-2 bg-white border rounded-lg">7 Hari</button>
        <button className="px-4 py-2 bg-white border rounded-lg">Bulan Ini</button>
        <button className="px-4 py-2 bg-white border rounded-lg">Export CSV</button>
        <button className="ml-auto px-4 py-2 bg-primary text-white rounded-lg">
          + Transaksi Baru
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="p-4 bg-white rounded-xl shadow flex items-center gap-3">
          <CurrencyDollarIcon className="h-8 w-8 text-primary" />
          <div>
            <p className="text-secondary">Omzet</p>
            <h2 className="text-lg font-bold">Rp 1.240.000</h2>
          </div>
        </div>
        <div className="p-4 bg-white rounded-xl shadow flex items-center gap-3">
          <ReceiptPercentIcon className="h-8 w-8 text-blue-500" />
          <div>
            <p className="text-secondary">Jumlah Transaksi</p>
            <h2 className="text-lg font-bold">38</h2>
          </div>
        </div>
        <div className="p-4 bg-white rounded-xl shadow flex items-center gap-3">
          <ChartBarIcon className="h-8 w-8 text-purple-500" />
          <div>
            <p className="text-secondary">Rata-rata</p>
            <h2 className="text-lg font-bold">Rp 32.600</h2>
          </div>
        </div>
        <div className="p-4 bg-white rounded-xl shadow flex items-center gap-3">
          <ArrowPathIcon className="h-8 w-8 text-danger" />
          <div>
            <p className="text-secondary">Refund</p>
            <h2 className="text-lg font-bold">Rp 80.000</h2>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Line Chart */}
        <div className="p-4 bg-white rounded-xl shadow">
          <h3 className="mb-4 font-semibold">Omzet per Hari</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={dummyDataomzetPerHari}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#057E7E" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="p-4 bg-white rounded-xl shadow">
          <h3 className="mb-4 font-semibold">Metode Pembayaran</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={dummyDatametodePembayaran}
                dataKey="value"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {dummyDatametodePembayaran.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="flex md:flex-row flex-col gap-6 mb-6 ">
{/* top product start*/}
<div className="bg-white rounded-xl shadow  w-full">
  <h3 className="mb-4 font-semibold">Top 5 product</h3>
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
{/* top product and */}

      {/* Bar Chart penjualan start */}
      <div className="p-4 bg-white rounded-xl shadow w-full">
        <h3 className="mb-4 font-semibold">Penjualan per Jam</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={penjualanPerJam}>
            <XAxis dataKey="jam" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#057E7E" />
          </BarChart>
        </ResponsiveContainer>
      </div>
 {/* Bar Chart penjualan end */}
      </div>

      {/* Table */}
      <div className="p-4 bg-white rounded-xl shadow">
        <h3 className="mb-4 font-semibold">Daftar Order</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="text-left p-2">ID</th>
              <th className="text-left p-2">Customer</th>
              <th className="text-left p-2">Produk</th>
              <th className="text-left p-2">Harga</th>
              <th className="text-left p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="p-2">INV-1001</td>
              <td className="p-2">John</td>
              <td className="p-2">Brownies Low Sugar</td>
              <td className="p-2">Rp 60.000</td>
              <td className="p-2 text-primary">Paid</td>
            </tr>
            <tr className="border-b">
              <td className="p-2">INV-1002</td>
              <td className="p-2">Alex</td>
              <td className="p-2">Lemon Tea</td>
              <td className="p-2">Rp 54.000</td>
              <td className="p-2 text-yellow-600">Pending</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
          </div>

    )


}


export default Penjualan;
