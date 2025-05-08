import React from 'react';
import { Outlet, useNavigate } from 'react-router';
import Navbar from '../components/Navbar';

import Loading from '../pages/loading';

const HomeLayout = () => {
  const {state}= useNavigate();
  return (
    <div>
      <Navbar></Navbar>      
      {state == "loading" ? <Loading/> : <Outlet/>}
      
    </div>
  );
};

export default HomeLayout;