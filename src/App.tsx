import './App.css';


import Dashboard from './page/dashboard/dashboard';
import Penjualan from './page/penjualan/penjualan';
import ProdukLayout from './page/product/produk-layout';
import Pengaturan from './page/pengaturan/pengaturan';
import Laporan from './page/laporan/laporan';


import LayoutUser from './page/user/layout-user';

import SignIn from './page/user/signIn';
import ProfileEdit from './page/user/profile-edit';
import Profile from './page/user/profile';
import { BrowserRouter , Routes , Route } from 'react-router';

// import TestRoute from './example/tetsRoute'

function App() {
  return (
    <>
     <BrowserRouter>
        <Routes>
          <Route path="/" index element={<Dashboard />} />
          <Route path="laporan" element={<Laporan />} />
          <Route path="penjualan" element={<Penjualan />} />
          <Route path="produk" element={<ProdukLayout />} />
          <Route path="pengaturan" element={<Pengaturan />} />
          {/* nested route =>  user page = /user/sign-in || /user/sign-in */}
          <Route path="user" element={<LayoutUser />}>
          <Route index element={<Profile />} />
            <Route path="sign-in" element={<SignIn />} />
            <Route path="sign-up" element={<SignIn />} />
            <Route path="edit" element={<ProfileEdit />} />
          </Route>

        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
