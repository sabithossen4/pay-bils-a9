// import React, { useEffect, useState } from 'react';
// import { useLoaderData, useParams } from 'react-router';
// import BillsDetails from '../components/BillsDetails';


// const SingleBills = () => {
//   const data= useLoaderData();
//   const {id} = useParams();
//   console.log(data,id)
//   const [singleBills, setSingleBills] = useState([]); 

//  useEffect(() =>{
//   const filterBills = data.filter( (bills) => bills.id == id );
//   setSingleBills(filterBills);
//  },[data,id])
//   return (
//     <div>
      
//       {
//         singleBills.map(bills => <BillsDetails key={bills.id} bills={bills}> </BillsDetails>)
//       }
//     </div>
//   );
// };

// export default SingleBills;