import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  // TIDAK SAYA GUNAKNA KARENA SUDAH ADA AXIOS
  // setuo untuk koneksi ke server , yang cukup gunaka url di project | 
  // server :{
  //   proxy :{
  //   "/" :{
  //       target : "http:127.0.0.1:5005",
  //       changeOrigin : true,
  //     }
  //
  //   }
  // }
})
