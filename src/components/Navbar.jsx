import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContex } from '../provider/AuthProvider';

const Navbar = () => {
  const {user} =use(AuthContex);
  return (
    <div className="navbar bg-indigo-950 shadow-sm text-white">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="text-black  menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li><NavLink>Home</NavLink></li>        
        <li><NavLink>Bills</NavLink></li>        
        <li><NavLink>Profile</NavLink></li>      
      </ul>
    </div>
    <a className="btn btn-ghost text-xl">Pay Bills</a>
    <a className="btn btn-ghost text-xl">{user && user.email}</a>
    

    
  </div>
  <div className="navbar-center  lg:flex">
    <ul className="menu menu-horizontal px-1">
        <li><NavLink to={'/'}>Home</NavLink></li>        
        <li><NavLink to={'/bills'}>Bills</NavLink></li>        
        <li><NavLink to={'/profile'}>Profile</NavLink></li>
    </ul>
  </div>
  <div className="navbar-end  gap-4">
    <Link to={'/register'} className="btn btn-primary">Register</Link>
    <Link to={'login'} className="btn btn-primary">Login</Link>
  </div>
</div>
  );
};

export default Navbar;