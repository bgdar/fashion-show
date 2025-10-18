import './App.css';

import DashboardLayout from './page/dashboard/dashboard-layout';
import Start from './page/dashboard/start';

import Penjualan from './page/penjualan/penjualan';

import ProdukLayout from './page/product/produk-layout';
import Produk from './page/product/produk';
import { ProdukManagement } from './page/product/produk-management';

import Pengaturan from './page/pengaturan/pengaturan';
import Laporan from './page/laporan/laporan';


import LayoutUser from './page/user/layout-user';

import SignIn from './page/user/signIn';
import ProfileEdit from './page/user/profile-edit';
import Profile from './page/user/profile';
import { BrowserRouter , Routes , Route } from 'react-router';
import Dashboard from './page/dashboard/dashboard';

// import TestRoute from './example/tetsRoute'

function App() {
  return (
    <>
     <BrowserRouter>
        <Routes>
          <Route path="/"  element={<DashboardLayout />} >
            <Route index element={<Dashboard/>}/>
            <Route path='start' element={<Start/>}/>
          </Route>

          <Route path="laporan" element={<Laporan />} />
          <Route path="penjualan" element={<Penjualan />} />

          <Route path="produk" element={<ProdukLayout />} >
            <Route index element={<Produk/>}/>
            <Route path='add' element={<ProdukManagement action='add' katagory='add' />} />
            <Route path='edit' element={<ProdukManagement action='edit' katagory='edit' />} />
          </Route>
          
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
