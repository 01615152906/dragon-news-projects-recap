import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
    return (
        <div className='flex items-center gap-5 bg-base-200 p-5'>
            <h2 className='bg-secondary p-4 rounded-xl' >Latest</h2>

          

            <Marquee className=' flex  gap-5 'pauseOnHover={true} speed={60}  >
  <p className='font-bold'> Match Highlights:  Germany vs Spain — as it happened   !   Match Highlights: Germany vs Spain as... </p>
    <p className='font-bold'> Match Highlights: Germany vs Spain — as it happened   !   Match Highlights: Germany vs Spain as... </p>
      <p className='font-bold'> Match Highlights: Germany vs Spain — as it happened   !   Match Highlights: Germany vs Spain as... </p>

            </Marquee>
        </div>
    );
};

export default LatestNews;