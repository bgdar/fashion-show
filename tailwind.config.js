import { VitePWA } from 'vite-plugin-pwa'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      bg: {
        primary: "#057E7E",
        primaryHover: "#046868",
        secondary: "#9a9a9a",
        secondaryHover: "#7f7f7f",
        success: "#e3f9dc",
        warning: "#f9f9e7",
        alert: "#fbedde",
        danger: "#f8d6d5",
      },
  colors: {
        primary: "#057E7E",
        primaryHover: "#046868",
        secondary: "#9a9a9a",

        success: "#85ae78",
        warning: "#b2af70",
        alert: "#bd956e",
        danger: "#c37a7d",

        // Background variants
    },
    borderColor : {
      primary: "#057E7E",
    }
  },
},
  plugins: [
    // configurasi PWA nantik masihada error ini
    // VitePWA({
    //      registerType: 'autoUpdate',   // service worker otomatis update
    //   manifest: {
    //     name: 'My Vite PWA',
    //     short_name: 'VitePWA',
    //     description: 'Contoh Progressive Web App dengan React + Vite',
    //     theme_color: '#ffffff',
    //     background_color: '#000000',
    //     display: 'standalone',
    //     start_url: '/',
    //     icons: [
    //       {
    //         src: 'icons/icon-192x192.png',
    //         sizes: '192x192',
    //         type: 'image/png'
    //       },
    //       {
    //         src: 'icons/icon-512x512.png',
    //         sizes: '512x512',
    //         type: 'image/png'
    //       }
    //     ]
    //   },
    //   workbox: {
    //     runtimeCaching: [
    //       {
    //         urlPattern: /^https:\\/\\/api\\.example\\.com\\/.*$/,
    //         handler: 'NetworkFirst',
    //         options: {
    //           cacheName: 'api-cache',
    //         }
    //       }
    //     ]
    //   }
    // })
  ],
}

