import React, { useContext, useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import logo from '../../assets/images/logo.png'
import { authContextData } from '../../Provider/AuthProvider';
import { toast } from 'react-toastify';
import { MdNightlight } from 'react-icons/md';
import { CiLight } from 'react-icons/ci';



const Navbar = () => {

    const [darkMode, setDarkMode] = useState(false);
    const { user, setUser, handleSignOut } = useContext(authContextData);

    const navigate = useNavigate();

    // console.log(user);


    const handleLogout = () => {
        handleSignOut()
            .then(() => {
                setUser(null);
                toast.success("Logged out successfully!");
                navigate("/");
            }).catch((error) => {
                console.log(error.message);
                toast.error("Something went wrong. Please try again.");
            });
    }

    const toggleTheme = () => {
        setDarkMode(!darkMode)
    }

    useEffect(() => {
        if (darkMode) {
            document.documentElement.setAttribute("data-theme", "dark");
        } else {
            document.documentElement.setAttribute("data-theme", "light");
        }
    }, [darkMode]);



    return (
        <div className="navbar !p-0 border-b">
            <div className="navbar-start">
                <Link to={"/"}><img className='max-w-[70px] md:max-w-[100px]' src={logo} alt="" /></Link>
                <button onClick={toggleTheme} className="btn btn-sm btn-primary">
                    {darkMode ? <CiLight /> : <MdNightlight />}
                </button>
            </div>
            <div className="navbar-end">
                <div className="dropdown dropdown-end">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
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
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal">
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
                </div>

                {
                    user ? <>
                        <div className="dropdown dropdown-end">
                            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                                <div className="w-10 rounded-full">
                                    <img
                                        alt="Tailwind CSS Navbar component"
                                        src={user.photoURL} />
                                </div>
                            </div>
                            <ul
                                tabIndex={0}
                                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                                <li><a>{user.displayName}</a></li>
                                <li onClick={handleLogout}><a>Logout</a></li>
                            </ul>
                        </div>
                    </> : <>
                        <ul className='menu menu-horizontal navbar-center flex'>
                            <NavLink className={({ isActive }) => (isActive ? 'text-yellow-600' : 'hover:text-yellow-600')} to={"/login"}><li className='p-2'>Login</li></NavLink>
                            <NavLink className={({ isActive }) => (isActive ? 'text-yellow-600' : 'hover:text-yellow-600')} to={"/signup"}><li className='p-2'>Sign Up</li></NavLink>
                        </ul>
                    </>
                }





            </div>
        </div>
    );
};

export default Navbar;