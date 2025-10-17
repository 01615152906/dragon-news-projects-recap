import React from 'react';

import { FaGithub } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import { Link } from 'react-router';

const SocialLogin = () => {
    return (
        <div>
            <h2 className='font-bold mb-5'>Login With</h2>


            <div className='space-y-5'>
                <Link className='btn btn-outline btn-secondary w-full' to="https://www.google.com/?authuser=0" > <FcGoogle size={25}/> Login With Google</Link>

                <Link className='btn btn-primary btn-outline w-full' to="https://github.com/" > <FaGithub size={25} /> Login With Github</Link>
            </div>
        </div>
    );
};

export default SocialLogin;