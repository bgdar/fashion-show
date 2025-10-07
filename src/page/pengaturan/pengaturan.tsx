import { Navbar } from "../../components/navbar";

import { BellIcon, UserCircleIcon, ShieldCheckIcon, GlobeAltIcon } from "@heroicons/react/24/outline";

import { Link } from "react-router";
/**
 * 
 * @returns pengaturan element
 */
const Pengaturan = () => {


    return (
        <main className="flex h-screen w-screen">
<Navbar/>
            
             <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-gray-200">
        <h1 className="text-2xl font-semibold text-gray-800">Pengaturan Akun</h1>
        <button className="px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary transition">
          Simpan Perubahan
        </button>
      </div>

      {/* Grid Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Profil Pengguna */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
          <div className="flex items-center gap-3 mb-4">
            <UserCircleIcon className="h-6 w-6 text-primary" />
            <h2 className="text-lg font-semibold text-gray-700">Profil Pengguna</h2>
          </div>
          <div className="space-y-4 text-sm text-secondary">
            <div>
              <p>Nama Pengguna</p>
              <input
                type="text"
                defaultValue="Zero"
                className="w-full mt-1 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:outline-none"
              />
            </div>
            <div>
              <p>Email</p>
              <input
                type="email"
                defaultValue="zero@example.com"
                className="w-full mt-1 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Keamanan */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
          <div className="flex items-center gap-3 mb-4">
            <ShieldCheckIcon className="h-6 w-6 text-indigo-600" />
            <h2 className="text-lg font-semibold text-gray-700">Keamanan</h2>
          </div>
          <div className="space-y-4 text-sm text-secondary">
            <div className="flex items-center justify-between">
              <span>Verifikasi Dua Langkah</span>
              <input type="checkbox" className="w-5 h-5 accent-teal-600" />
            </div>
            <div className="flex items-center justify-between">
              <span>Notifikasi Login Baru</span>
              <input type="checkbox" className="w-5 h-5 accent-teal-600" defaultChecked />
            </div>
            <button className="mt-3 w-full px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
              Ubah Kata Sandi
            </button>
          </div>
        </div>

        {/* Notifikasi */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
          <div className="flex items-center gap-3 mb-4">
            <BellIcon className="h-6 w-6 text-amber-500" />
            <h2 className="text-lg font-semibold text-gray-700">Notifikasi</h2>
          </div>
          <div className="space-y-3 text-sm text-secondary">
            <div className="flex items-center justify-between">
              <span>Notifikasi Email</span>
              <input type="checkbox" className="w-5 h-5 accent-teal-600" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <span>Notifikasi Aplikasi</span>
              <input type="checkbox" className="w-5 h-5 accent-teal-600" />
            </div>
          </div>
        </div>

        {/* Bahasa & Lokasi */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
          <div className="flex items-center gap-3 mb-4">
            <GlobeAltIcon className="h-6 w-6 text-green-600" />
            <h2 className="text-lg font-semibold text-gray-700">Bahasa & Lokasi</h2>
          </div>
          <div className="space-y-4 text-sm text-secondary">
            <div>
              <p>Bahasa</p>
              <select className="w-full mt-1 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:outline-none">
                <option>Indonesia</option>
                <option>English</option>
              </select>
            </div>
            <div>
              <p>Zona Waktu</p>
              <select className="w-full mt-1 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:outline-none">
                <option>Asia/Jakarta (GMT+7)</option>
                <option>Asia/Singapore (GMT+8)</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-gray-400 pt-4 border-t">
        <p>
          © 2025 Zero Dashboard —{" "}
          <Link to="/about" className="text-primary hover:underline">
            Tentang Aplikasi
          </Link>
        </p>
      </div>
    </div>

        </main>
        
    )
}

export default Pengaturan;