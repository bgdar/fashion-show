import LayoutUser from "./wrapping-auth"
/**
 *  page untuk sign up
 * @returns element sign up
 */
const SignUp = () => {



    return (

        <LayoutUser judul="Create Account" message="Daftar untuk memulai mengelola toko Anda" >

            <form action="" method="post">
                <input type="text" name="username" id="username" placeholder="username baru" />

            </form>
     </LayoutUser>

    )
}

export default SignUp;