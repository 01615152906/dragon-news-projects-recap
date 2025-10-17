import React from 'react';
import Navbar from '../Components/Navbar';
import { Outlet } from 'react-router';

const AuthLayout = () => {
    return (
        <div className='bg-base-200 '>
<header className='w-11/12 mx-auto py-5   '>
    <Navbar></Navbar>
</header>


<main className='py-5 mx-auto w-11/12 '>
    <Outlet></Outlet>
</main>
        </div>
    );
};

export default AuthLayout;