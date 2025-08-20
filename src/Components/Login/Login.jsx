import React, { use } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../Context/AuthProvider";
import Swal from "sweetalert2";

const Login = () => {
  const {  logIn, googleLogin } = use(AuthContext);
  const location =useLocation()

   const navigate= useNavigate()

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;


    logIn(email, password)
      .then((result) => {
        e.target.reset();
        Swal.fire({
          title: ` Login Succeessful
              Welcome ${result.user.displayName}`
           
          ,
          icon: "success",
          draggable: true,
        });
        navigate(`${location.state? location.state: '/'}`)
      })
      .catch((err) => {
       
        Swal.fire({
  title: err.message,
  icon: "error",
  draggable: true
});
      });
  };
  const handleGoogleLogin = () => {
    googleLogin()
      .then((res) => {
        Swal.fire({
          title:
           
             ` Login Succeessful <br />
              Welcome ${res.user.displayName}`,
            
        
          icon: "success",
          draggable: true,
        });
          navigate(`${location.state? location.state: '/'}`)
      })
      .catch((err) => {
        Swal.fire({
          title: (
            <div>
              <br />
              `${err.message}`
            </div>
          ),
          icon: "error",
          draggable: true,
        });
      });
  };
  return (
    <div className="hero bg-base-200 min-h-screen mt-3 ">
      <Helmet>
        <title>Freelance Zone - Login</title>
      </Helmet>
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl  ">
        <h1 className="text-2xl font-bold text-center mt-7">
          Login your account
        </h1>
        <form onSubmit={handleLogin} className="card-body">
          <fieldset className="fieldset">
            {/* email */}
            <label className="label text-black">Email</label>
            <input
              type="email"
              name="email"
              className="input"
              placeholder="Email"
              required
              // value={''}
            />
            {/* password */}
            <label className="label text-black">Password</label>
            <div className="relative">
              <input
                className="input "
                type="password"
                name="password"
                placeholder="Password"
                required
              />
            </div>

            <div><Link href="#" className="text-violet-600">Forgot password?</Link></div>

            <button type="submit" className="btn btn-neutral mt-1">
              Login
            </button>

            {/* <ToastContainer/> */}
            <div className="text-center text-black font-semibold">
              <p>Or</p>
            </div>
            <button
              onClick={handleGoogleLogin}
              className="btn bg-white text-white border-[#e5e5e5] bg-gradient-to-r from-pink-500 to-violet-500"
            >
              <svg
                aria-label="Google logo"
                width="16"
                height="16"
                className="rounded-full"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 512 512"
              >
                <g>
                  <path d="m0 0H512V512H0" fill="#fff"></path>
                  <path
                    fill="#34a853"
                    d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                  ></path>
                  <path
                    fill="#4285f4"
                    d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                  ></path>
                  <path
                    fill="#fbbc02"
                    d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                  ></path>
                  <path
                    fill="#ea4335"
                    d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                  ></path>
                </g>
              </svg>
              Login with Google
            </button>
            <div className="mt-2 text-sm text-center">
              <p className="">
                Don't have an account?
                <Link to="/register" className="text-pink-600 ml-1">
                  Register Now
                </Link>
              </p>
            </div>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default Login;
