import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import userIcon from "../assets/user.png";
import { AuthContext } from '../Provider/AuthProvider';
const Navbar = () => {
 const {user, logOut} = use(AuthContext);

const handleLogOut = () =>{
    // console.log("user trying to logout")
logOut()
.then(() =>{
    alert('Your Logged Out successfully')
})
.catch((error) =>{
    console.log(error)
})
}


    return (
        <div className='flex justify-between items-center     '>
            

<div> {user && user.email} </div>


    <div className=' nav flex gap-5 text-accent '>
    <NavLink to="/">Home</NavLink>
<NavLink to="/about">About</NavLink>
<NavLink to="/career">Career</NavLink>

</div>

<div className=' login  flex gap-5'>

    <img className='w-12 rounded-full' src={`${user ? user.photoURL : userIcon}`} alt="" />

{user ? <Link onClick={handleLogOut} className='btn btn-primary px-10' >LogOut
    </Link>:    
     <Link to="/auth/login" className='btn btn-primary px-10'>Login</Link>}




</div>

            
        </div>
    );
};

export default Navbar;