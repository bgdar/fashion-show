import { Link } from "react-router";
import { CalendarDateRangeIcon } from "@heroicons/react/24/outline";

import { Navbar } from "./navbar";

interface HeaderProps {
  judul: string;
}

const Header = ({ judul }: HeaderProps) => {
  return (
    <header className="w-full p-3 bg-card shadow-md flex justify-between items-center ">

      <h2 className="text-lg font-bold">{judul}</h2>

      <div className="flex items-center gap-4 justify-center">
        <div className="border-2 p-3 rounded-md ">
            <CalendarDateRangeIcon className="w-5 h-5 inline-block mr-2" />
        <input type="date" name="" id="" />
        </div>

        <div className="flex items-center justify-center">
      <picture className="w-10 h-10 rounded-full border-2 border-primary overflow-hidden shadow-sm hover:shadow-md transition-all">
        <source media="(min-width: 1024px)" srcSet="/img/banner-large.jpg" />
        <source media="(min-width: 640px)" srcSet="/img/banner-medium.jpg" />

        <Link to="/user">
          <img
            src="https://github.com/bgdar.png"
            alt="Foto Profil"
            className="w-full h-full object-cover rounded-full cursor-pointer"
          />
        </Link>
      </picture>
    </div>
      </div>
    </header>
  );
};

export default Header;
