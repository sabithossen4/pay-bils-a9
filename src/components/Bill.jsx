// import React from 'react';
// import { Link } from 'react-router';

// const Bill = ({bill}) => {
//   // console.log(bill);
//   const {id,icon,organization,bill_type,amount,due_date} = bill;
//   return (
//     <div>
      
//       <div className='flex m-4  border px-4 justify-around items-center'>
//         <img className='w-[100px]' src={icon} alt="" />
//         <h1>{organization}</h1>
//         <h1>  {bill_type}</h1>
//         <h1>Amount: {amount}</h1>
//         <h1>Due-date : {due_date}</h1>
//         <Link to={`/bills/${id}`}><button className='btn btn-primary'>See Details</button></Link>
//       </div>
//     </div>
//   );
// };

// export default Bill;