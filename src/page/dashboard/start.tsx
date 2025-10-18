// halaman tutor utama setelah user login , halaman ini hanya bisa diakses saat prtama kali login 
// dan tidak setelahnya , untuk AI mendapatkan data dari  usernya , untuk generate dashboard

import axios from "axios"
import { useEffect, useState, type JSX } from "react"

import { api } from "../../api/api"

const Start = () : JSX.Element => {

    const [isLoading , setIsloading ] = useState<boolean>(true);
    const [data , setData ] = useState<any>(null);

    //handle data dari server
    useEffect(()=>{
        const fetchData = async () => {
            try {
                const response = await api.get("/api/tutor");
                setData(response.data);
                console.log(response.data);
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setIsloading(false);
            }
        };
        fetchData();
    },[])
// onLoad={()=>setIsloading(false)}  // hanya untuk img , iframe , video , audio , link dll
return (
    <div className="p-4 space-y-4">
        {isLoading ? (
            <div>

            <div className="fixed inset-0 bg-white flex items-center justify-center z-50">
                <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-32 w-32"></div>
                </div>
                <div>
        <h3>Welcome</h3>
        <div >
            <p>Selamat data di feshion show , mari kelola keuangan , iventory dan brand anda untuk feshion yang lebih baik</p>
        </div>
            </div>
            </div>
        ):(
            <main>
                <form action="/tutor" method="post">

<input type="text" name="username" id="username" />

                </form>

            </main>
        )}

    </div>
)


}

export default Start; 