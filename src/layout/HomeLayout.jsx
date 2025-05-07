import React from 'react';
import { Outlet, useNavigate } from 'react-router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Loading from '../pages/loading';

const HomeLayout = () => {
  const {state}= useNavigate();
  return (
    <div>
      <Navbar></Navbar>      
      {state == "loading" ? <Loading/> : <Outlet/>}
      <Footer></Footer>
    </div>
  );
};

export default HomeLayout;