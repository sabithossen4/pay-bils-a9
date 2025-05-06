import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContex } from '../provider/AuthProvider';

const Login = () => {
  const [error,setError] = useState("");
  const {signIn} = use(AuthContex);
  // console.log(user)

  

  const location = useLocation();
  console.log(location);

  const navigate = useNavigate();

  const handelLogin = (e)=>{
      e.preventDefault();
      const form = e.target;
      const email=form.email.value;
      const password =form.password.value;
      // console.log(email,password);

      signIn(email,password).then((result) => {        
        const user = result.user; 
        console.log(user);           
       navigate(`${location.state? location.state : "/"}`);   
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        // alert(errorCode,errorMessage)
        setError(errorCode)
      });
  }

  return (
    <div>
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl text-center m-auto mt-10">
      <h1 className="text-3xl font-bold">Please Login</h1>
      <form onSubmit={handelLogin} className="card-body">
        <div className="fieldset">
          <label className="label">Email</label>
          <input type="email" name="email" className="input" placeholder="Email" required />
          <label className="label">Password</label>
          <input type="password" name="password" className="input" placeholder="Password" aria-required />
          <div>
            <a className="link link-hover">Forgot password?</a>
          </div>
          {
            error && <p className='text-red-400'>{error}</p> 
           }
          
          <button  type='submit' className="btn btn-neutral mt-4">
            Login
           
            </button>
        </div>
        <p>New to this site ? please <Link to='/register' className='text-blue-500 underline'>Register</Link></p>
      </form>
    </div>
  </div>
  );
};

export default Login;