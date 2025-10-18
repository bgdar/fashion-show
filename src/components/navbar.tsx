import { ChartBarIcon, CubeIcon, ArchiveBoxIcon, ShoppingCartIcon, DocumentTextIcon } from "@heroicons/react/24/outline";
import { NavLink } from "react-router";

/**
 * gunakan di paling atas agar di destop ke samping kiri dan di mobile di bawah
 * @returns elemtn navbar
*/
export const Navbar = ()=>{

      return (
        <>
      {/* Sidebar (Desktop) */}
     <nav className="hidden md:flex flex-col h-screen w-56 border-r p-4">

      <div className="flex justify-between p-4"><img src="/logo.png" alt="fectionshow" className="w-[35px] h-[35px] " />
      <h3 className=" text-lgP font-bold">fection show</h3>
      </div>
      
      
      <ul className="space-y-4 text-gray-600 font-medium">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center gap-2 cursor-pointer transition rounded-md  ${
                isActive ? "text-primary  bg-[#e6f2f2] p-2 font-semibold" : "hover:text-primary"
              }`
            }
          >
            <ChartBarIcon className="h-6 w-6" /> Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/produk"
            className={({ isActive }) =>
              `flex items-center gap-2 cursor-pointer transition rounded-md ${
                isActive ? "text-primary bg-[#e6f2f2] p-2 font-semibold" : "hover:text-primary"
              }`
            }
          >
            <CubeIcon className="h-6 w-6" /> Produk
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/penjualan"
            className={({ isActive }) =>
              `flex items-center gap-2 cursor-pointer transition rounded-md ${
                isActive ? "text-primary bg-[#e6f2f2] p-2 font-semibold" : "hover:text-primary"
              }`
            }
          >
            <ShoppingCartIcon className="h-6 w-6" /> Penjualan
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/laporan"
            className={({ isActive }) =>
              `flex items-center gap-2 cursor-pointer transition rounded-md ${
                isActive ? "text-primary bg-[#e6f2f2] p-2 font-semibold" : "hover:text-primary"
              }`
            }
          >
            <DocumentTextIcon className="h-6 w-6" /> Laporan
          </NavLink>
        </li>
      </ul>
    </nav>

      {/* Bottom Navbar (Mobile) */}
     <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t shadow-md">
      <ul className="flex justify-around items-center py-2 text-gray-600 text-sm">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex flex-col items-center cursor-pointer transition rounded-md ${
                isActive ? "text-primary bg-[#e6f2f2] p-2 font-semibold" : "hover:text-primary"
              }`
            }
          >
            <ChartBarIcon className="h-6 w-6" />
            <span>Dashboard</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/produk"
            className={({ isActive }) =>
              `flex flex-col items-center cursor-pointer transition rounded-md ${
                isActive ? "text-primary bg-[#e6f2f2] p-2 font-semibold" : "hover:text-primary"
              }`
            }
          >
            <CubeIcon className="h-6 w-6" />
            <span>Produk</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/penjualan"
            className={({ isActive }) =>
              `flex flex-col items-center cursor-pointer transition rounded-md ${
                isActive ? "text-primary bg-[#e6f2f2] p-2 font-semibold" : "hover:text-primary"
              }`
            }
          >
            <ShoppingCartIcon className="h-6 w-6" />
            <span>Penjualan</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/laporan"
            className={({ isActive }) =>
              `flex flex-col items-center cursor-pointer transition rounded-md ${
                isActive ? "text-primary bg-[#e6f2f2] p-2 font-semibold" : "hover:text-primary"
              }`
            }
          >
            <DocumentTextIcon className="h-6 w-6" />
            <span>Laporan</span>
          </NavLink>


        </li>
        <li>
          <NavLink
            to="/pengaturan"
            className={({ isActive }) =>
              `flex flex-col items-center cursor-pointer transition rounded-md ${
                isActive ? "text-primary bg-[#e6f2f2] p-2 font-semibold" : "hover:text-primary"
              }`
            }
          >
            <ArchiveBoxIcon className="h-6 w-6" />
            <span>Pengaturan</span>
          </NavLink>
        </li>
      </ul>
    </nav>
    </>

      )


}