// import React, { createContext, useEffect, useState } from 'react';
// import { getAuth, createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword } from "firebase/auth";
// import app from './../firebase/firebase.config';

// export const AuthContex= createContext();
// const auth=getAuth(app);

// const AuthProvider = ({children}) => {
//   const [user,setUser] =useState(null);

//   const createUser= (email,password) =>{
//     return createUserWithEmailAndPassword(auth,email,password);
//   };

//   const signIn= (email,password) =>{
//     return signInWithEmailAndPassword(auth,email,password);
//   };

  
//   useEffect(() =>{
//     const unsubscribe = onAuthStateChanged(auth, (currentUser)=>{
//       setUser(currentUser)
//     })
//     return() =>{
//       unsubscribe();
//     };
//   },[]);

//   const authData ={
//     user,
//     setUser,
//     createUser,
//     signIn,
//   };
//   return <AuthContex value={authData}> {children}</AuthContex>
// };

// export default AuthProvider;