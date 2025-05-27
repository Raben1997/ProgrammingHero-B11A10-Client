import React from 'react';
import whyimage from '../../assets/images/whyuse.png'
import { Typewriter } from 'react-simple-typewriter';
import { Fade } from "react-awesome-reveal";

const WhyUse = () => {





    return (
        <div className='md:flex md:items-center md:justify-between md:gap-5 sec-gap'>
            <div className='md:w-1/2'>
                <img className='w-full' src={whyimage} alt="" />
            </div>
            <div className='md:w-1/2'>
                <h2>Why Use <span className='text-yellow-400'>
                    <Typewriter
                        words={['Roommate Finder', 'Roommate Finder', 'Roommate Finder', 'Roommate Finder']}
                        loop={5}
                        cursor
                        cursorStyle='|'
                    />
                </span></h2>
                <Fade cascade damping={1e-1}>
                    <p>Roommate Finder is the perfect website to help you quickly and easily find the right roommate. Searching for a place to live in a new city can be challenging, but Roommate Finder makes it simple and convenient. You can browse through profiles of potential roommates, connect with them, and find the best match to share your living space.</p>
                    <p>The website prioritizes safety and trust, so you can confidently find a reliable roommate. With various filters like budget, location, and preferences, Roommate Finder helps you narrow down your options and choose the perfect roommate for your needs.</p>
                    <p>Whether you are moving to a new city or just looking for a better living arrangement, Roommate Finder is the easiest and most reliable way to find a compatible roommate.</p>
                </Fade>
            </div>
        </div>
    );
};

export default WhyUse;