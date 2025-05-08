import React, { use, useState } from 'react';
import Bill from '../components/Bill';


const billsDataPromise = fetch('/billsData.json').then((res)=>res.json()); 

const Bills = () => {
  const billsData = use(billsDataPromise);
  const [selectType, setSelectType] =useState('All');
  // console.log(billsData);

  const billTypes = ['All', ...new Set(billsData.map((bill) => bill.bill_type ))];

  const filtereBills = selectType === 'All' ? billsData : billsData.filter((bill) => bill.bill_type === selectType);

  return (
    <div className=' bg-cyan-950 text-white'>
      <h1 className='text-center pt-8 font-bold text-2xl'>My Bills</h1>

        <div>
          <select
             className='bg-indigo-950 p-2 rounded'
             value={selectType}
             onChange={(e) => setSelectType(e.target.value)}
             >
              {billTypes.map((type, index) => (
                <option key={index} value={type} >
                  {type}
                </option>
              ))}
          </select>
        </div>

      {
        filtereBills.map(bill => <Bill key={bill.id} bill={bill}> </Bill>)
      }
    </div>
  ); 
};

export default Bills;