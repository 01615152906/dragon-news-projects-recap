import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';
const FindUS = () => {
    return (
        <div>
            <h2 className='font-bold mb-5'>FindUs</h2>

<div className=''>
    <div className="join join-vertical w-full ">
  <a href="https://www.facebook.com/">
    <button className="btn bg-base-100 mb-5 w-full justify-start text-[#706F6F]  join-item"> <FaFacebook className='text-[#3B599C] ' size={25} ></FaFacebook> Facebook</button>
  </a>
 <a href="https://en.wikipedia.org/wiki/Twitter">
     <button className="btn bg-base-100 w-full  justify-start text-[#706F6F]  mb-5 join-item"> <FaTwitter className=' text-[#58A7DE]  '  size={25}  ></FaTwitter> Twitter</button>
 </a>
<a href="https://www.instagram.com/">
  <button className="btn bg-base-100 w-full justify-start  join-item text-[#706F6F] "> <FaInstagram className='bg-gradient-to-r rounded-full from-[#f58529] via-[#dd2a7b] to-[#515bd4]  '  size={25}  ></FaInstagram> Instagram</button></a>
</div>
</div>




        </div>
    );
};

export default FindUS;