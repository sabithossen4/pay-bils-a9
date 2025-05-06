import React, { use, useState } from 'react';
import { Link } from 'react-router';
import { AuthContex } from '../provider/AuthProvider';

const Register = () => {
  const [emailError,setEmailError] = useState("");
 

  const {createUser,setUser} = use(AuthContex);
  const handelRegister = (e)=>{
    e.preventDefault();
    const form = e.target;
    const name=form.name.value;
    const photo =form.photo.value;
    const email=form.email.value;
    const password =form.password.value;
    console.log(name,photo,email,password);

    if(password.length<6 || !/[A-Z]/.test(password) || !/[a-b]/.test(password)){
      setEmailError('Password should be more 5 character');
      return;
    }
   
    else{setEmailError("");}

    createUser(email,password).then((result) => {       
      const user = result.user;  
      console.log(user)   
      setUser(user) 
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      alert(errorMessage,errorCode);
});
};
  return (
    <div>
    <div>
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl text-center m-auto mt-10">
      <h1 className="text-3xl font-bold">Register Now!</h1>
      <div className="card-body">
        <form onSubmit={handelRegister}  className="fieldset">
          <label className="label">Name</label>
          <input type="text" className="input" name='name' placeholder="Name" required  />

          <label className="label">Photo URL</label>
          <input type="text" name='photo'  className="input" placeholder="Photo URL" required />

          <label className="label">Email</label>
          <input type="email" className="input" name='email' placeholder="Email" required />
        

          <label className="label">Password</label>
          <input type="password" className="input" name='password' placeholder="Password" required />
          {
            emailError && <p className='text-red-500 font-bold'>{emailError}</p>
          }
          <div>            
          </div>
          <button type='submit' className="btn btn-neutral mt-4">Register</button>
        </form>
        <p>Already Have an account ? please <Link to='/login' className='text-blue-500 underline'>Login</Link></p>
      </div>
    </div>
  </div>
  </div>
  );
};

export default Register;