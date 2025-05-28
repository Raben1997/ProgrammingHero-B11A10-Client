import React, { useContext } from 'react';
import { useLoaderData, useNavigate } from 'react-router';
import Navbar from '../component/Navbar/Navbar';
import Footer from '../component/Footer/Footer';
import { Slide } from 'react-awesome-reveal';
import { authContextData } from '../Provider/AuthProvider';
import { toast } from 'react-toastify';

const MyListingUpdate = () => {
    const { user } = useContext(authContextData);
    const updateData = useLoaderData();
    const navigate = useNavigate();

    const handleUpdateRoommate = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const updateRoommateData = Object.fromEntries(formData.entries());
        // console.log(updateRoommateData);


        fetch(`https://roommate-finder-server-weld.vercel.app/roommate/${updateData._id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updateRoommateData)
        })
            .then(res => res.json())
            .then((data) => {
                if (data.modifiedCount) {
                    toast.success("Roommate Update successfully!");
                    navigate('/my_listings');
                }
            })





    }

    return (
        <>
            <Navbar></Navbar>
            <div className='sec-gap'>
                <form onSubmit={handleUpdateRoommate} className='mx-auto max-w-[600px] p-4 md:p-5 lg:p-6 border rounded-2xl'>
                    <Slide>
                        <h2>Update <span className='text-yellow-400'>Roommate</span></h2>
                    </Slide>
                    <div className='space-y-4'>
                        <input type="text" name='title' placeholder="Title" className="input w-full" required defaultValue={updateData.title} />
                        <input type="text" name='location' placeholder="Location" className="input w-full" required defaultValue={updateData.location} />
                        <input type="text" name='rentamount' placeholder="Rent Amount" className="input w-full" required defaultValue={updateData.rentamount} />
                        <input type="text" name='roomtype' placeholder="Room Type" className="input w-full" required defaultValue={updateData.roomtype} />
                        <input type="text" name='lifestylepreferences' placeholder="Lifestyle Preferences" className="input w-full" required defaultValue={updateData.lifestylepreferences} />
                        <input type="text" name='phone' placeholder="Contact" className="input w-full" required defaultValue={updateData.phone} />
                        <div>
                            <label className='pr-3'>Availability : </label>
                            <input type="radio" name="availability" className="radio radio-xs mr-2" value="yes" id='avail1' defaultChecked={updateData.availability === "yes"} />
                            <label htmlFor="avail1" className='cursor-pointer mr-4'>Available</label>
                            <input type="radio" name="availability" className="radio radio-xs mr-2" value="no" id='avail2' defaultChecked={updateData.availability === "no"} />
                            <label htmlFor="avail2" className='cursor-pointer mr-4'>Not Available</label>
                        </div>
                        <input type="text" name='useremail' placeholder="User Email" className="input w-full" required value={user.email} readOnly />
                        <input type="text" name='username' placeholder="User Name" className="input w-full" required value={user.displayName} readOnly />
                        <textarea name="description" placeholder='Description' className="input w-full h-[140px] py-2" defaultValue={updateData.description}></textarea>
                        <button type='submit' className="btn btn-primary w-full">Update Roommate</button>
                    </div>
                </form>
            </div>
            <Footer></Footer>
        </>
    );
};

export default MyListingUpdate;