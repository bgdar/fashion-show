import LayoutUser from "./wrapping-auth"

/**
 * page untuk sign in
 * @returns element sign in
 */
const SignIn = () => {
    return (
    
    <LayoutUser judul="Welcome Back!" message="Silahkan masuk ke akun Anda" >
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Masukkan Email
              </label>
              <input
                type="email"
                placeholder="nama@email.com"
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-teal-600 focus:border-teal-600 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Masukkan Password Anda
              </label>
              <input
                type="password"
                placeholder="********"
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-teal-600 focus:border-teal-600 text-sm"
              />
              <div className="flex justify-end mt-1">
                <a href="#" className="text-xs text-teal-600 hover:underline">
                  Lupa Password?
                </a>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-teal-600 text-white py-2 rounded-md hover:bg-teal-700 transition"
            >
              Sign In
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-grow h-px bg-gray-300" />
            <span className="px-3 text-sm text-gray-500">atau</span>
            <div className="flex-grow h-px bg-gray-300" />
          </div>

          {/* Google Sign In */}
          <button className="w-full border border-gray-300 flex items-center justify-center py-2 rounded-md hover:bg-gray-50 transition">
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              className="w-5 h-5 mr-2"
            />
            <span className="text-sm font-medium text-gray-700">
              Sign in with Google
            </span>
          </button>
                  
    </LayoutUser>
        
    )
}


export default SignIn;