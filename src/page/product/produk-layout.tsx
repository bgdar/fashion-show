import { Route , Routes, Outlet} from "react-router";
import Produk from "./produk";

const ProdukLayout = () =>{


    return (
        <>

        <Routes >
            <Route index element={<Produk/> } />

        </Routes>

        
        

        </>
    )
}


export default ProdukLayout ;