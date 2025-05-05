import React from 'react';

const Banner = () => {
  return (
    <div>
      <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse ">
      <div className='max-w-[600px]' >
      <img  src='/banar.png' alt="" />
      </div>
    <div>
      <h1 className="text-5xl font-bold">Pay Bill at ease</h1>
      <p className="py-6">
        Billing and Payment effortless experience for everyone
      </p>
      <button className="btn btn-primary">Bill</button>
    </div>
  </div>
</div>
    </div>
  );
};

export default Banner;