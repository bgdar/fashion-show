import type { ReactNode } from "react"

interface LayoutUserProps {

    judul : string ,
    message : string ,
    children : ReactNode,


}

/**
 * lement ini yang akan menjadi pembungkus utama untuk sign in dan sign up
 * @returns element layout user
 */
const WrappingAuth =  ({judul, message, children} : LayoutUserProps)=>{

    return (
        <>
          <div className="min-h-screen flex flex-col md:flex-row">
      {/* Bagian Kiri (Background Hijau) */}
      <div className="hidden md:flex w-1/2 bg-teal-700 text-white flex-col items-center justify-center p-8">
        {/* Icon contoh */}
        <div className="mb-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-32 h-32"
            fill="none"
            viewBox="0 0 24 24"
            stroke="white"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </div>
        <h2 className="text-2xl font-bold mb-2">
          Solusi Manajemen Tokomu dengan Mudah
        </h2>
        <p className="text-center max-w-sm">
          Atur produk, kelola stok, dan percepat penjualan dengan platform yang
          praktis.
        </p>
      </div>

      {/* Bagian Mobile Background (di belakang form) */}
      <div className="absolute md:hidden inset-0 bg-teal-700 -z-10" />

      {/* Bagian Form */}
      <div className="flex-1 flex items-center justify-center bg-white px-6 py-10 md:px-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-800">{judul}</h1>
            <p className="text-sm text-gray-500">
              {message}
            </p>
          </div>

{/* ini form yang di inject berdasarkan signIn atau signUp  */}
{children}
        
         
        </div>
      </div>
    </div>
        </>
    )
}

export default WrappingAuth;