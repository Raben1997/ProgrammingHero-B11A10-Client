import React from 'react';
import aboutimage from '../assets/images/about.jpg'
import { Fade, Slide } from "react-awesome-reveal";
import { Typewriter } from 'react-simple-typewriter';

const AboutUs = () => {
    return (
        <div className='flex flex-col-reverse md:flex-row md:items-center md:justify-between md:gap-5 sec-gap'>
            <div className='md:w-1/2'>
                <Slide>
                    <h2><span className='text-yellow-400'>About </span>
                        <Typewriter
                            words={['Us', 'Us', 'Us', 'Us']}
                            loop={5}
                            cursor
                            cursorStyle='|'
                        />
                    </h2>
                </Slide>
                <Fade cascade damping={1e-1}>
                    <p>Roommate Finder is dedicated to making the process of finding a compatible roommate easy, safe, and reliable. We understand how challenging it can be to find the right person to share your living space, especially in a new city or when relocating. Our platform connects individuals looking for roommates by providing detailed profiles, secure communication, and helpful search filters based on location, budget, lifestyle, and preferences.</p>
                    <p>Our mission is to create a trusted community where users can find roommates who match their needs and lifestyles, ensuring a comfortable and harmonious living experience. At Roommate Finder, your safety and satisfaction are our top priorities, and we continuously work to improve our services to meet your expectations.</p>
                    <p>Whether you’re a student, young professional, or anyone seeking a roommate, Roommate Finder is here to help you find the perfect match easily and confidently. Join us today and make your search for a roommate simple and stress-free!</p>
                </Fade>
            </div>
            <div className='md:w-1/2'>
                <img className='w-full pb-4 md:pb-0' src={aboutimage} alt="" />
            </div>
        </div>
    );
};

export default AboutUs;