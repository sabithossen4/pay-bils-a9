import React, { use } from 'react';
import { Link } from 'react-router';
import { AuthContex } from '../provider/AuthProvider';

const Bill = ({bill}) => {
  // console.log(bill);
  const {id,icon,organization,bill_type,amount,due_date} = bill;
   const {paidBills} =use(AuthContex);
   const isPaid = paidBills.includes(id);
  return (
    <div>
      
      <div className='flex m-4  border px-4 justify-around items-center'>
        <img className='w-[100px]' src={icon} alt="" />
        <h1>{organization}</h1>
        <h1>  {bill_type}</h1>
        <h1>Amount: {amount}</h1>
        <h1>Due-date : {due_date}</h1>
        <Link to={`/bills/${id}`}><button className='btn btn-primary'>See Details</button></Link>
        <h1><h1>{isPaid && <span>✅</span>}</h1></h1>
      </div>
    </div>
  );
};

export default Bill;