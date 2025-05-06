import React, { use } from 'react';
import Bill from '../components/Bill';

const billsDataPromise = fetch('/billsData.json').then((res)=>res.json()); 

const Bills = () => {
  const billsData = use(billsDataPromise);
  // console.log(billsData);
  return (
    <div className=' bg-cyan-950 text-white'>
      <h1 className='text-center pt-8 font-bold text-2xl'>My Bills</h1>
      {
        billsData.map(bill => <Bill key={bill.id} bill={bill}> </Bill>)
      }
    </div>
  ); 
};

export default Bills;