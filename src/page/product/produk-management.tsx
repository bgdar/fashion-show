import  React, { type JSX } from "react"



interface ProdukManagementPropt {
  katagory  : string ,
  action : string ,
}

/**
 * @params katagory : katagory product ( add | edit )
 *@returns : Element katagoty  product management ( add | edit )
 */
export const ProdukManagement : React.FC<ProdukManagementPropt> = ( { katagory   , action ,  } ) : JSX.Element =>{

  return (
    <>
           <main className="border-2 rounded-md shadow-black shadow-md p-5 mt-5 bg-white max-w-xl mx-auto">
      <h4 className="text-lg font-semibold mb-4 capitalize">
        {katagory} Produk
      </h4>

      <form action={action} className="space-y-4">
        {/* Upload Foto */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Upload Foto
          </label>
          <div className="border-2 border-dashed border-gray-300 rounded-md p-6 text-center cursor-pointer hover:bg-gray-50">
            <p className="text-gray-500 text-sm">
              Drag & drop gambar atau klik untuk upload
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Maksimal 2MB, 1 gambar
            </p>
          </div>
        </div>

        {/* Nama Produk */}
        <div>
          <label htmlFor="namaProduk" className="block text-sm font-medium mb-1">
            Nama Produk*
          </label>
          <input
            type="text"
            id="namaProduk"
            name="namaProduk"
            placeholder="Brownies Cokelat"
              required
            className="w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
          <p className="text-xs text-gray-400 mt-1">2–70 karakter</p>
        </div>

        {/* Kategori */}
        <div>
          <label htmlFor="kategori" className="block text-sm font-medium mb-1">
            Kategori*
          </label>
          <select
            id="kategori"
            name="kategori"
            className="w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
          >
            <option value="baju">baju </option>
            <option value="celana">celana</option>
            <option value="sepatu">sepatu</option>
          </select>
        </div>

        {/* Harga Jual */}
        <div>
          <label htmlFor="harga" className="block text-sm font-medium mb-1">
            Harga Jual*
          </label>
          <input
            type="text"
            id="harga"
            name="harga"
            placeholder="Rp 40000"
              required
            className="w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
        </div>

        {/* Stok Awal */}
        <div>
          <label htmlFor="stok" className="block text-sm font-medium mb-1">
            Stok Awal*
          </label>
          <input
            type="number"
            id="stok"
            name="stok"
            placeholder="0"
            className="w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
        </div>

        {/* Ambang Low-Stock */}
        <div>
          <label htmlFor="lowStock" className="block text-sm font-medium mb-1">
            Ambang Low-Stok*
          </label>
          <input
            type="number"
            id="lowStok"
            name="lowStok"
            placeholder="5"
            className="w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
          <p className="text-xs text-gray-400 mt-1">
            Tampilkan peringatan saat stok di ambang.
          </p>
        </div>

        {/* SKU / Barcode */}
        <div>
          <label htmlFor="sku" className="block text-sm font-medium mb-1">
            SKU / Barcode
          </label>
          <input
            type="text"
            id="sku"
            name="sku"
            placeholder="BP-001"
            className="w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
          <p className="text-xs text-gray-400 mt-1">
            Dapat digunakan untuk pencetakan label.
          </p>
        </div>

        {/* Tampilkan di Katalog */}
        <div className="flex items-center justify-between">
          <div>
            <label
              htmlFor="tampilkan"
              className="block text-sm font-medium mb-1"
            >
              Tampilkan di Katalog
            </label>
            <p className="text-xs text-gray-400">
              Produk akan terlihat di etalase katalog.
            </p>
          </div>
          <input
            type="checkbox"
            id="tampilkan"
            className="toggle accent-blue-500 scale-125 cursor-pointer"
            defaultChecked
          />
        </div>

        {/* Deskripsi Singkat */}
        <div>
          <label htmlFor="deskripsi" className="block text-sm font-medium mb-1">
            Deskripsi Singkat
          </label>
          <textarea
            id="deskripsi"
            name="deskripsi"
            placeholder="Brownies cokelat loyang 20×20 cm..."
            className="w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
          ></textarea>
        </div>

        {/* Tombol Submit */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full bg-primary text-white rounded-md py-2 hover:bg-blue-700 transition"
          >
            Simpan Produk
          </button>
        </div>
      </form>
    </main>
      

    </>
)
}
