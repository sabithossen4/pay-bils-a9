import React, { use, useState } from 'react';
import { AuthContex } from '../provider/AuthProvider';
import { useLocation, useNavigate } from 'react-router';
import { toast } from 'react-toastify';


const BillsDetails = ({bills}) => {
  const {icon,organization,bill_type,amount,due_date} = bills;
  const {balance,setBalance,paidBills,setPaidBills} =use(AuthContex);
  const [isPaid,setIsPaid] =useState(false);

  const location = useLocation();
  // console.log(location);

  const navigate = useNavigate();

  const handelPayBills = () =>{

    if(isPaid || paidBills.includes(bills.id)){
      toast.warning('Already Bills Paid ');
      
      return;
    }

    if(balance>= amount){
      setBalance(balance-amount);
      setIsPaid(true);
      setPaidBills([...paidBills, bills.id])
      navigate(`${location.state? location.state : "/bills"}`);
      toast.success('Bills paid successfully');
    }
    else{
      toast.error('balance nai')
    }
  }
  console.log(isPaid)
  return (
    <div className='bg-orange-100'>
      
      <div className='flex  px-4  justify-center gap-12 items-center w-8/12 mx-auto text-center py-20 min-h-[calc(100vh-100px)]'>
        <img className='w-[350px] bg-base-200 p-20' src={icon} alt="" />
        <div className='text-left text-black'>
        <h1 className='text-2xl '>{organization}</h1>
        <h1 className='py-4'> Bill type :  {bill_type}</h1>
        <h1>Amount: <span className='font-bold' >{amount} BDT</span></h1>
        <h1 className='py-4'>Due-date : {due_date}</h1>
        <button onClick={handelPayBills} className='btn btn-primary' disabled={isPaid || paidBills.includes(bills.id)}>Pay Bills</button>
        
        </div>
      </div>
    </div>
  );
};

export default BillsDetails;