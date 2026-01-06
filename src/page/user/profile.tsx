import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';

import {
  UserCircleIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  ChartBarIcon,
  ArrowTrendingUpIcon,
} from '@heroicons/react/24/outline';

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
} from 'recharts';

import { Navbar } from '../../components/navbar';
import Asisten from '../../components/asisten';
import { api } from '../../api/api';

const dummyDataactivityData = [
  { month: 'Jan', transaksi: 10 },
  { month: 'Feb', transaksi: 15 },
  { month: 'Mar', transaksi: 18 },
  { month: 'Apr', transaksi: 22 },
  { month: 'Mei', transaksi: 20 },
  { month: 'Jun', transaksi: 25 },
];

/**
 * halaman profile untuk user
 * @returns element profile user
 */
const Profile = (): React.JSX.Element => {


  interface typeDataUser {
    username : string,
    email : string,
  }

  const [dataUser ,setDataUser] = useState<typeDataUser>();


  useEffect(()=>{

    api.get("/user") 
    .then((res)=>{
        const data = res.data;
        console.info("user : ",data["data_user"])
        setDataUser(data["data_user"])
      })

  },[])




  return (
    <div className="flex justify-center  h-full text-center w-full bg-white">
      <Navbar />
      <div className="space-y-6 w-full p-6 overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-gray-800">
            Profil Pengguna
          </h1>
          <Link
            className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primaryHover transition"
            to={'/user/edit'}
          >
            Edit Profil
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-5 rounded-xl shadow-sm flex flex-col items-center text-center">
            <UserCircleIcon className="w-20 h-20 text-primary mb-3" />
            <h2 className="text-xl font-semibold text-gray-800">
              { dataUser?.username || "emty"}
            </h2>
            <p className="text-gray-500 text-sm mb-3">Administrator</p>

            <div className="w-full border-t my-3" />

            <div className="space-y-2 text-sm text-gray-700 w-full">
              <p className="flex items-center gap-2 justify-center">
                <EnvelopeIcon className="w-4 h-4 text-gray-500" />{' '}
                {dataUser?.email || "email emty"}
              </p>
              <p className="flex items-center gap-2 justify-center">
                <PhoneIcon className="w-4 h-4 text-gray-500" /> +62 812 3456
                7890
              </p>
              <p className="flex items-center gap-2 justify-center">
                <MapPinIcon className="w-4 h-4 text-gray-500" /> Jakarta,
                Indonesia
              </p>
            </div>
          </div>

          {/* Statistik Aktivitas */}
          <div className="bg-white p-5 rounded-xl shadow-sm col-span-2">
            <h3 className="text-lg font-semibold mb-3 text-gray-800 flex items-center gap-2">
              <ChartBarIcon className="w-5 h-5 text-primary" />
              Aktivitas Transaksi
            </h3>

            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={dummyDataactivityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="transaksi"
                  stroke="#057e7e"
                  strokeWidth={2}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Statistik Penjualan */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-5 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold mb-3 text-gray-800 flex items-center gap-2">
              <ArrowTrendingUpIcon className="w-5 h-5 text-primary" />
              Statistik Penjualan
            </h3>

            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={dummyDataactivityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="transaksi" fill="#057e7e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Aktivitas Terakhir */}
          <div className="bg-white p-5 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              Aktivitas Terbaru
            </h3>

            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="w-3 h-3 bg-green-500 rounded-full mt-1"></span>
                <p>Menambahkan produk baru: Kaos Oversized</p>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-3 h-3 bg-yellow-500 rounded-full mt-1"></span>
                <p>Mengedit harga: Topi Baseball Rp 65.000</p>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-3 h-3 bg-red-500 rounded-full mt-1"></span>
                <p>Menghapus produk: Jaket Bomber</p>
              </li>
            </ul>
          </div>
        </div>
        <Asisten/>
      </div>
    </div>
  );
};

export default Profile;
