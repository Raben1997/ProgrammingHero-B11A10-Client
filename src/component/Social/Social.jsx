import React from 'react';
import { FaFacebookF,FaWhatsapp,FaEnvelope } from 'react-icons/fa';

const Social = () => {
    return (
        <div className='pt-4 md:pt-7'>
            <ul className='flex flex-wrap justify-center items-center text-white gap-6'>
                <li><a className='hover:text-yellow-600' href="https://www.facebook.com/raben.haldar.1997/" target='_blank'><FaFacebookF /></a></li>
                <li><a className='hover:text-yellow-600' href="https://wa.me/+919609034547" target='_blank'><FaWhatsapp /></a></li>
                <li><a className='hover:text-yellow-600' href="mailto:raben.haldar.1993@gmail.com" target='_blank'><FaEnvelope /></a></li>
            </ul>
        </div>
    );
};

export default Social;