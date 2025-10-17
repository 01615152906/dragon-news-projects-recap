import React, { Suspense } from 'react';
import Categories from '../Categories';





const LeftAside = () => {
    return (
        <div className='text-center items-center justify-items-center justify-center'>
       <Suspense  fallback={ <span className="loading loading-spinner loading-xl"></span>}>
          <Categories></Categories>

       </Suspense>


   

        </div>
        
    );
};

export default LeftAside;