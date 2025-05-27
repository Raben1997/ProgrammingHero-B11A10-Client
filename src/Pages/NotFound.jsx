import React from 'react';
// import notFound from '../assets/images/notfound.jpg';

const NotFound = () => {

    return (
        <div className='min-h-screen w-full relative'>
            <strong className='absolute top-1/2 left-1/2 -translate-1/2 text-[120px] sm:text-[180px] md:text-[200px] lg:text-[220px] xl:text-[250px]'>404</strong>
            <h1 style={{
                WebkitTextStroke: '1px white'
            }} className='absolute top-1/2 left-1/2 -translate-1/2 text-red-600 w-full text-center'>Page Not Found</h1>
        </div>
    );
};

export default NotFound;