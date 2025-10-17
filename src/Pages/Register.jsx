import React, { use, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';

const Register = () => {

    
const {createUser, setUser, updateUser  } = use(AuthContext);
const [error, setError] = useState("");

const [nameError, setNameError] = useState("");

const navigate = useNavigate();


const handleRegister = (e) =>{

  


e.preventDefault();
// console.log(e.target)
const form = e.target;
const name = form.name.value;
if(name.length <5){
  setNameError('name should be more then 5 character');
  return;

}
else{
  setNameError("");
} 

const photo = form.photo.value;
const email = form.email.value;
const password = form.password.value;
console.log(name,photo, email,password);

createUser(email, password)

  .then((result) => {
    
    const user = result.user;
    // console.log(user);

updateUser({displayName:name, photoURL:photo})

.then(()=>{


    setUser({...user, displayName:name, photoURL:photo});


navigate("/")
   
    // setUser(user);
    .catch((error) => {
  // An error occurred
  // ...
  console.log(error);
  setUser(user);
});

})
.catch((error) => {
console.log(error);
setUser(user);
});

   
  })
  .catch((error) => {
    // const errorCode = error.code;
    const errorMessage = error.message;
  //  alert(errorMessage)
      setError(errorMessage);

  });


}


    return (
 <div className='flex justify-center items-center min-h-screen'>

           
<div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
            <h2 className='font-semibold text-2xl text-center'>
            Register your account
          </h2>
      <form onSubmit={handleRegister}  className="card-body ">
        <fieldset className="fieldset">
            {/* Your Name */}
          <label className="label">Your Name</label>
          <input type="text" name='name' className="input" placeholder="Enter your name" required />
{
nameError && <p className='text-xs text-error'> {nameError} </p>
}


            {/* Photo URL*/}
          <label className="label">Photo URL</label>
          <input type="text" name='photo' className="input" placeholder="Enter your password" required />
            {/* email */}
          <label className="label">Email address</label>
          <input type="email" name='email' className="input" placeholder="Enter your email address" required />
          {/* password*/}
          <label className="label">Password</label>
          <input type="password" name='password' className="input" placeholder="Enter your password" required />
          {/* forgot password
          <div><a className="link link-hover">Forgot password?</a></div> */}

  {error && <p className='text-red-500 text-xs'> {error} </p> }


          <button type='submit' className="btn btn-neutral bg-primary mt-4">Register</button>

          <p className='font-semibold text-center pt-5'>
           Allready Have An Account ? {""}  <Link className='text-secondary' to="/auth/login" >Login</Link> </p>
        </fieldset>
      </form>
    </div>


        </div>
    
    );
};

export default Register;