import React, { createContext, useEffect, useState } from 'react';
import { getAuth, createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import app from './../firebase/firebase.config';

export const AuthContex= createContext();
const auth=getAuth(app);

const AuthProvider = ({children}) => {
  const [user,setUser] =useState(null);
  const [loading,setLoading] = useState(true);
  console.log(loading,user)
  

  const createUser= (email,password) =>{
    return createUserWithEmailAndPassword(auth,email,password);
  };

  const signIn= (email,password) =>{
    return signInWithEmailAndPassword(auth,email,password);
  };
  const logOut =() =>{
    return signOut(auth);
  };
  const updateUser = (updateData)=>{
    return updataProfile(auth.currentUser, updateData);
  }

  
  useEffect(() =>{
    const unsubscribe = onAuthStateChanged(auth, (currentUser)=>{
      setUser(currentUser);
      setLoading(false);
    });
    return() =>{
      unsubscribe();
    };
  },[]);

  const authData ={
    user,
    setUser,
    createUser,
    signIn,
    logOut,
    loading,
    setLoading,
    updateUser,
  };
  return <AuthContex value={authData}> {children}</AuthContex>
};

export default AuthProvider;