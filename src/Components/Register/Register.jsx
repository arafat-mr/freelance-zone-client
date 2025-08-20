import React, { use } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router";
import { AuthContext } from "../../Context/AuthProvider";
import { ToastContainer } from "react-toastify";
import Swal from "sweetalert2";
const Register = () => {
  const { createUser, setUser, updateUser, googleLogin } = use(AuthContext);
 
  const handleRegister = (e) => {
    e.preventDefault();
  
    const form = e.target;
    const name = form.name.value;
    const photo = form.photoURL.value;

    const email = form.email.value;
    const password = form.password.value;
   
    const passwordReq = /^(?=.*[A-Z])(?=.*[a-z]).{6,}$/;
    if (passwordReq.test(password)) {
      ("");
    } else {
      
      Swal.fire({
        title:
          "Password must contain  a Uppercase,a LowerCase and at least 6 digits",
        icon: "error",
        draggable: true,
      });
      return;
    }

 

    createUser(email, password)
      .then((result) => {
        const userName = result.user;
        updateUser({ displayName: name, photoURL: photo })
          .then((result) => {
            setUser({ ...userName, displayName: name, photoURL: photo });
            form.reset();
          
            Swal.fire({
              title: "User Created Successfully",
              icon: "success",
              draggable: true,
            });
          })
          .catch((err) => {
           
            Swal.fire({
              title: `${err.message}`,
              icon: "error",
              draggable: true,
            });
          });
      })
      .catch((err) =>{
        
      } )
  };
  const handleGoogleLogin = () => {
    googleLogin()
      .then((res) => {
       
        Swal.fire({
          title: `Welcome ${res.user.displayName}`,
          icon: "success",
          draggable: true,
        });
      })
      .catch((err) => {
       
        Swal.fire({
          title: "error",
          icon: "error",
          draggable: true,
        });
      });
  };
  return (
    <div className="hero bg-base-200 min-h-screen mt-3 ">
      <Helmet>
        <title>Freelance Zone - Register</title>
      </Helmet>
      <ToastContainer />
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl  ">
        <h1 className="text-2xl font-bold text-center mt-5">
          Register your account
        </h1>
        <form onSubmit={handleRegister} className="card-body">
          <fieldset className="fieldset">
            {/* <ToastContainer/> */}
            {/* name */}
            <label className="label text-black">Name</label>
            <input
              type="text"
              className="input"
              name="name"
              placeholder="Name"
              required
            />

            {/* photo */}
            <label className="label text-black">Photo URL</label>
            <input
              type="text"
              className="input"
              name="photoURL"
              placeholder="PhotoURL"
              required
            />
            {/* email */}
            <label className="label text-black">Email</label>
            <input
              type="email"
              className="input"
              name="email"
              placeholder="Email"
              required
            />
            {/* password */}

            <label className="label text-black">Password</label>
            <div className="relative">
              <input
                type="password"
                className="input "
                name="password"
                placeholder="Password"
                required
              />
              <button
                type="button"
                className="btn btn-xs absolute  top-2 right-5 border-0 bg-transparent"
              ></button>
            </div>
            {/* button */}
            <button type="submit" className="btn btn-neutral mt-2">
              Register
            </button>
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
              Continue with Google
            </button>
            <div className="mt-2 text-sm text-center">
              <p>
                Already have an account?{" "}
                <Link to="/login" className="text-pink-600">
                  Login Now
                </Link>
              </p>
            </div>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default Register;
