import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router';
import logo from '../../assets/images/logo.png'
import { authContextData } from '../../Provider/AuthProvider';
import Social from '../Social/Social';

const Footer = () => {
    const { user } = useContext(authContextData);


    return (
        <footer className="footer sm:footer-horizontal text-base-content !py-10 border-t">
            <aside>
                <Link to={"/"}><img className='max-w-[70px] md:max-w-[100px]' src={logo} alt="" /></Link>
                <Social></Social>
            </aside>
            <nav className='!list-none'>
                <h6 className="footer-title">Services</h6>
                <ul>
                    <NavLink className={({ isActive }) => (isActive ? 'text-yellow-600' : 'hover:text-yellow-600')}
                        to={"/"}><li className='p-2'>Home</li></NavLink>
                    <NavLink className={({ isActive }) => (isActive ? 'text-yellow-600' : 'hover:text-yellow-600')} to={"/browse_listings"}><li className='p-2'>Browse Listings</li></NavLink>
                    {
                        user && <>
                            <NavLink className={({ isActive }) => (isActive ? 'text-yellow-600' : 'hover:text-yellow-600')} to={"/add_to_find_roommate"}><li className='p-2'>Add to Find Roommate</li></NavLink>
                            <NavLink className={({ isActive }) => (isActive ? 'text-yellow-600' : 'hover:text-yellow-600')} to={"/my_listings"}><li className='p-2'>My Listings</li></NavLink>
                        </>
                    }
                </ul>
            </nav>
            <nav>
                <h6 className="footer-title">Company</h6>
                <ul>
                    <li className='p-2'><a className="link link-hover">About us</a></li>
                    <li className='p-2'><a className="link link-hover">Contact</a></li>
                    <li className='p-2'><a className="link link-hover">Jobs</a></li>
                    <li className='p-2'><a className="link link-hover">Press kit</a></li>
                </ul>
            </nav>
            <nav>
                <h6 className="footer-title">Legal</h6>
                <ul>
                    <li className='p-2'><a className="link link-hover">Terms of use</a></li>
                    <li className='p-2'><a className="link link-hover">Privacy policy</a></li>
                    <li className='p-2'><a className="link link-hover">Cookie policy</a></li>
                </ul>
            </nav>
        </footer>
    );
};

export default Footer;