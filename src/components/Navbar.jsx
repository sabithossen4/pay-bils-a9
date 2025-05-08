import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContex } from '../provider/AuthProvider';
import { toast } from 'react-toastify';


const Navbar = () => {
  const {user,logOut,balance} =use(AuthContex);

  const handleLogOut =() =>{
    logOut().then(() => {
      toast.error('LogOut Succesfully')
    }).catch((error) => {
      toast.error(error);
    });
  }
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
        <li><NavLink to={'/'}>Home</NavLink></li>        
        <li><NavLink to={'/bills'}>Bills</NavLink></li>        
        <li><NavLink to={'/profile'}>Profile</NavLink></li>      
      </ul>
    </div>
    <a className="btn btn-ghost text-xl">Pay Bills</a>
    {/* <a className="btn btn-ghost text-xl">{user && user.email}</a> */}
    

    
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
        <li><NavLink to={'/'}>Home</NavLink></li>        
        <li><NavLink to={'/bills'}>Bills</NavLink></li>        
        <li><NavLink to={'/profile'}>Profile</NavLink></li>
    </ul>
  </div>

  <div className="navbar-end  gap-4">   
    {
      user ? 

      <div className="dropdown">
      <div tabIndex={0} role="button" className=" cursor-pointer">
      
      {/* {
        user.photoURL ? <img className='rounded-full max-w-[60px] ' src={user.photoURL} alt="" /> : <img className='rounded-full ' src="/user.png" alt="" />
      } */}

      <img className='rounded-full max-w-[50px] ' src={`${user.photoURL? user.photoURL : '/user.png'
      }`}/>

      </div>
      <ul
        tabIndex={0}
        className="text-amber-100  menu menu-sm dropdown-content bg-gray-800 rounded-box  z-1 mt-3 w-52 p-2 right-0 shadow  ">
        <li>{user && user.displayName}</li>        
        <li>{user && user.email}</li>        
        <li>{balance} /-</li>   
        <div onClick={handleLogOut}><Link to={'/'} className="cursor-pointer px-3 hover:bg-gray-500">LogOut</Link></div>  
           
      </ul>
    </div>

       : <div><Link to={'/register'} className="btn btn-primary">Register</Link>
      <Link to={'/login'} className="btn btn-primary">Login</Link></div>
    }
  </div>
</div>
  );
};

export default Navbar;