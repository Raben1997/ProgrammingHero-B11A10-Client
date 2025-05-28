import React, { useContext } from 'react';
import Navbar from '../component/Navbar/Navbar';
import Footer from '../component/Footer/Footer';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';
import { authContextData } from '../Provider/AuthProvider';
import { Slide } from 'react-awesome-reveal';

const AddToFindRoommate = () => {

    const { user } = useContext(authContextData);
    const navigate = useNavigate();

    const handleAddRoommate = e => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const addRoommateFormData = Object.fromEntries(formData.entries());
        const addRoommateData = { ...addRoommateFormData, like: 0 }



        fetch("https://roommate-finder-server-weld.vercel.app/roommates", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(addRoommateData)
        })
            .then(res => res.json())
            .then(data => {
                if (data.insertedId) {
                    toast.success("Roommate Added successfully!");
                    navigate("/my_listings");
                }
            })



    }





    return (
        <>
            <Navbar></Navbar>
            <div className='sec-gap'>
                <form onSubmit={handleAddRoommate} className='mx-auto max-w-[600px] p-4 md:p-5 lg:p-6 border rounded-2xl'>
                    <Slide>
                        <h2>Add <span className='text-yellow-400'>Roommate</span></h2>
                    </Slide>
                    <div className='space-y-4'>
                        <input type="text" name='title' placeholder="Title" className="input w-full" required />
                        <input type="text" name='location' placeholder="Location" className="input w-full" required />
                        <input type="text" name='rentamount' placeholder="Rent Amount" className="input w-full" required />
                        <input type="text" name='roomtype' placeholder="Room Type" className="input w-full" required />
                        <input type="text" name='lifestylepreferences' placeholder="Lifestyle Preferences" className="input w-full" required />
                        <input type="text" name='phone' placeholder="Contact" className="input w-full" required />
                        <div>
                            <label className='pr-3'>Availability : </label>
                            <input type="radio" name="availability" className="radio radio-xs mr-2" defaultChecked value="yes" id='avail1' />
                            <label htmlFor="avail1" className='cursor-pointer mr-4'>Available</label>
                            <input type="radio" name="availability" className="radio radio-xs mr-2" value="no" id='avail2' />
                            <label htmlFor="avail2" className='cursor-pointer mr-4'>Not Available</label>
                        </div>
                        <input type="text" name='useremail' placeholder="User Email" className="input w-full" required value={user.email} readOnly />
                        <input type="text" name='username' placeholder="User Name" className="input w-full" required value={user.displayName} readOnly />
                        <textarea name="description" placeholder='Description' className="input w-full h-[140px] py-2"></textarea>
                        <button type='submit' className="btn btn-primary w-full">Add Roommate</button>
                    </div>
                </form>
            </div>
            <Footer></Footer>
        </>
    );
};

export default AddToFindRoommate;