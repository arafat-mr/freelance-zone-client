import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import './Navbar.css';
import { AuthContext } from '../../Context/AuthProvider';
import Swal from 'sweetalert2';
import ThemeToogle from '../ThemeToogle/ThemeToogle';

const Navbar = () => {
  const { user, logOut } = use(AuthContext);

  const handleLogout = () => {
    logOut()
      .then(() => {
        Swal.fire({
          title: "Successfully logged out",
          icon: "success",
        });
      })
      .catch(err => {
        Swal.fire({
          title: `${err.message}`,
          icon: "error",
        });
      });
  };

  const links = (
    <>
      <NavLink to="/" className="hover:text-secondary">Home</NavLink>
      <NavLink to="/add-task" className="hover:text-secondary">Add Task</NavLink>
      <NavLink to="/browse-task" className="hover:text-secondary">Browse Task</NavLink>
      <NavLink to="/my-posted-task" className="hover:text-secondary">My Posted Task</NavLink>
    </>
  );

  return (
    <div className="navbar w-11/12 mx-auto bg-base-100">
     
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost -ml-7 lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 text-center bg-gray-200"
          >
            {links}
          </ul>
        </div>
        <Link to="/" className="text-violet-400 font-semibold -ml-3 md:ml-3 text-lg md:text-2xl">
          <span className='text-secondary'>Freelance</span> <span className='-ml-1'>Zone</span>
        </Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 space-x-5 font-semibold">
          {links}
        </ul>
      </div>

    
      <div className="navbar-end -mr-2 md:-mr-0">
        <div className='flex gap-1 md:gap-3 items-center ml-2'>
          <ThemeToogle />

        
          <div className="tooltip tooltip-bottom" data-tip={user ? user.displayName || 'User' : 'Guest'}>
            <div className='rounded-full w-9 h-9 md:w-10 md:h-10 font-bold overflow-hidden'>
              <img
                className='object-center object-cover w-full h-full '
                src={user ? user.photoURL : "/userimg.jpg"}
                alt="User"
              />
            </div>
          </div>

      
       {/* <div className="bg-secondary px-3 py-1 rounded-sm text-white">
  {user ? (
    <div><button onClick={handleLogout}>Logout</button></div>
  ) : (
    <div className="flex justify-between">
      <div><Link to="/login">Login</Link></div>
      <div className='ml-4'><Link to="/register">Signup</Link></div>
    </div>
  )}
</div> */}
<div className=' '>
  {
    user? <div><button className='btn btn-secondary' onClick={handleLogout}>Logout</button></div>: <div className='flex'>
       <Link to={'/login'} className='md:btn mr-1 md:btn-secondary p-1 md:px-3 rounded-md text-sm bg-pink-600 text-white' >Login</Link>
  <Link to={'/register'} className='md:btn md:btn-secondary p-1 md:px-3 text-sm bg-pink-600 rounded-md text-white'>Signup</Link>
    </div>
  }
 
</div>


        </div>
      </div>
    </div>
  );
};

export default Navbar;
