import React from 'react';
import Navbar from '../component/Navbar/Navbar';
import Footer from '../component/Footer/Footer';
import WhyUse from '../component/WhyUse/WhyUse';
import AboutUs from './AboutUs';
import Carousel from '../component/Carousel/Carousel';
import FeaturedRoommates from '../component/FeaturedRoommates/FeaturedRoommates';

const Home = () => {
    return (
        <>
            <Navbar></Navbar>
            <Carousel></Carousel>
            <AboutUs></AboutUs>
            <FeaturedRoommates></FeaturedRoommates>
            <WhyUse></WhyUse>
            <Footer></Footer>
        </>
    );
};

export default Home;