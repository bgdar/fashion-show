

import { Routes  , Outlet } from "react-router"

const LayoutUser = () => {

    return (

        <div>

            {/* halaman utama user */}
            <Outlet/>

        </div>
    
        
    )
}

export default LayoutUser;