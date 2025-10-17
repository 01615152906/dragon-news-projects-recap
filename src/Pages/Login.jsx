import React, { use, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
import { useNavigate } from 'react-router';

const Login = () => {
  const [error, setError] = useState("");
const {signIn} = use(AuthContext);
const location = useLocation();
const navigate = useNavigate();

// console.log(location)
const handleLogin = (e) =>{
e.preventDefault();
const form = e.target;
const email = form.email.value;
const password = form.password.value;
// console.log({email, password})
signIn(email, password)
.then((result) =>{
  const user = result.user;
// console.log(user);
navigate(`${location.state ? location.state : "/"}`)

})
.catch((error) =>{
  const errorCode = error.code;
    // const errorMessage = error.message;
    // alert(errorCode, errorMessage);
    setError(errorCode);
})

};

    return (
 <div className='flex justify-center items-center min-h-screen'>

           
<div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
            <h2 className='font-semibold text-2xl text-center'>
            Login your account
          </h2>
      <form onSubmit={handleLogin} className="card-body ">
        <fieldset className="fieldset">
          {/* email */}
          <label className="label">Email address</label>
          <input type="email" name='email' required className="input" placeholder="Enter your email address" />
          {/* password */}
          <label className="label">Password</label>
          <input type="password" name='password' className="input" required placeholder="Enter your password" />
          <div><a className="link link-hover">Forgot password?</a></div>
           <p className='text-red-500 text-xs'>  </p> 

                     {error && <p className='text-red-500 text-xs'> {error} </p> }

          <button type="submit" className="btn btn-neutral bg-primary mt-4">Login</button>

          <p className='font-semibold text-center pt-5'>Dont’t Have An Account ? {""}  <Link className='text-secondary' to="/auth/register" >Register</Link> </p>
        </fieldset>
      </form>
    </div>


        </div>
    
    );
};

export default Login;