
import { Link } from "react-router"
import { ArrowLeftIcon, CameraIcon, EnvelopeIcon, MapPinIcon, PhoneIcon, UserIcon } from "@heroicons/react/24/outline";

const ProfileEdit = () => {

    return  (

         <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-gray-200">
        <div className="flex items-center gap-3">
          <Link to="/user" className="p-2 rounded-lg hover:bg-gray-100 transition">
            <ArrowLeftIcon className="h-6 w-6 text-gray-700" />
          </Link>
          <h1 className="text-2xl font-semibold text-gray-800">Edit Profil</h1>
        </div>
        <button className="px-4 py-2 rounded-lg bg-teal-600 text-white hover:bg-teal-700 transition">
          Simpan
        </button>
      </div>

      {/* Foto Profil */}
      <div className="flex flex-col items-center bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <div className="relative">
          <img
            src="https://github.com/bgdar.png"
            alt="Foto Profil"
            className="w-28 h-28 rounded-full border-4 border-white shadow-md object-cover"
          />
          <button className="absolute bottom-0 right-0 bg-teal-600 p-2 rounded-full text-white hover:bg-teal-700 transition">
            <CameraIcon className="w-4 h-4" />
          </button>
        </div>
        <h2 className="mt-3 text-lg font-medium text-gray-800">Zero</h2>
        <p className="text-sm text-gray-500">Administrator</p>
      </div>

      {/* Form Edit */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">Informasi Pribadi</h2>
        <div className="grid md:grid-cols-2 gap-5">
          {/* Nama Lengkap */}
          <div>
            <label className="flex items-center gap-2 text-sm text-gray-600 mb-1">
              <UserIcon className="h-4 w-4 text-gray-500" />
              Nama Lengkap
            </label>
            <input
              type="text"
              defaultValue="Zero"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:outline-none"
            />
          </div>

          {/* Email */}
          <div>
            <label className="flex items-center gap-2 text-sm text-gray-600 mb-1">
              <EnvelopeIcon className="h-4 w-4 text-gray-500" />
              Alamat Email
            </label>
            <input
              type="email"
              defaultValue="zero@example.com"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:outline-none"
            />
          </div>

          {/* Nomor Telepon */}
          <div>
            <label className="flex items-center gap-2 text-sm text-gray-600 mb-1">
              <PhoneIcon className="h-4 w-4 text-gray-500" />
              Nomor Telepon
            </label>
            <input
              type="tel"
              defaultValue="+62 812 3456 7890"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:outline-none"
            />
          </div>

          {/* Lokasi */}
          <div>
            <label className="flex items-center gap-2 text-sm text-gray-600 mb-1">
              <MapPinIcon className="h-4 w-4 text-gray-500" />
              Lokasi
            </label>
            <input
              type="text"
              defaultValue="Jakarta, Indonesia"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Informasi Tambahan */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">Informasi Tambahan</h2>
        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Tentang Saya</label>
            <textarea
              rows={4}
              defaultValue="Saya adalah pengembang web full-stack yang fokus pada React dan Node.js."
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:outline-none"
            ></textarea>
          </div>
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Tautan Sosial</label>
            <input
              type="url"
              defaultValue="https://github.com/bgdar"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

    
    </div>
    )
}

export default ProfileEdit;