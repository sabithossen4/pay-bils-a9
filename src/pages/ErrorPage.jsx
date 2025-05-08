import React from 'react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router';


const ErrorPage = () => {
  return (
    <div>
      <Navbar></Navbar>
      <div className='text-center bg-gray-100 m-auto w-15/16 rounded-4xl py-6 pb-10 mt-14 '>
      <h1 className='font-bold text-3xl py-6'>404- Not Found</h1>
      
      <div className='flex justify-center items-center gap-2 font-bold py-6'>
      
      
      </div>
      <Link to="/"><button className='btn btn-primary rounded-4xl'>Home Page</button></Link>
    </div>
    <div>      
    </div>   
    </div>
  );
};

export default ErrorPage;