import React from 'react';
import { Outlet, useNavigation } from 'react-router';
import Header from '../Components/Header';
import LatestNews from '../Components/LatestNews';
import Navbar from '../Components/Navbar';
import LeftAside from '../Components/homeLayout/LeftAside';
import RightAside from '../Components/homeLayout/RightAside';
import Loading from '../Pages/Loading';





const HomeLayout = () => {

    const { state } = useNavigation();
    return (
        <div className='  ' >
            <header className='my-5 '>


<Header></Header>

<section className=' w-11/12 mx-auto my-4  '>
    <LatestNews></LatestNews>
</section>

        <nav className='w-11/12 mx-auto my-4  '>
      <Navbar></Navbar>
</nav>

            </header>


<main className='w-11/12 mx-auto my-5 mt-10 grid grid-cols-12 '>

{/* left */}
<aside className='col-span-3 sticky top-5 h-fit '>
    <LeftAside></LeftAside>
</aside>

{/* main */}
<section className='col-span-6 '>
    {
    state == "loading" ? <Loading></Loading> : <Outlet></Outlet>
}
    {/* {state == "loading " <Loading> : <Outlet></Outlet>} */}
{/* <Outlet></Outlet> */}
</section>
 {/* right */}
<aside className='col-span-3 ml-5 sticky top-5 h-fit '>
    <RightAside></RightAside>
</aside>

</main>

            
        </div>
    );
};

export default HomeLayout;