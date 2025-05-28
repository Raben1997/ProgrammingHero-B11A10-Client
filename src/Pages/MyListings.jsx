import React, { useContext, useState } from 'react';
import Navbar from '../component/Navbar/Navbar';
import Footer from '../component/Footer/Footer';
import { Link, useLoaderData } from 'react-router';
import { authContextData } from '../Provider/AuthProvider';
import { Slide } from 'react-awesome-reveal';
import { MdDelete, MdEditSquare } from 'react-icons/md';
import Swal from 'sweetalert2';

const MyListings = () => {


    const { user } = useContext(authContextData);
    const listings = useLoaderData();
    const initialMyListings = listings.filter(listing => user.email === listing.useremail);

    const [myListings, setMyListings] = useState(initialMyListings);





    const handleDelete = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`https://roommate-finder-server-weld.vercel.app/roommate/${id}`, {
                    'method': 'DELETE'
                })
                    .then(res => res.json())
                    .then(() => {
                        const delMyListings = myListings.filter(myListing => myListing._id !== id);
                        Swal.fire({
                            title: "Deleted!",
                            text: "Your file has been deleted.",
                            icon: "success"
                        });
                        setMyListings(delMyListings);
                    })
            }
        });
    }


    return (
        <>
            <Navbar></Navbar>
            <div className='sec-gap'>
                <Slide>
                    <h2>My <span className='text-yellow-400'>Listing</span></h2>
                </Slide>
                <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
                    <table className="table">
                        {/* head */}
                        <thead>
                            <tr>
                                <th>No</th>
                                <th>Title</th>
                                <th>Location</th>
                                <th>Rent Ammount</th>
                                <th>Room Type</th>
                                <th>Contact</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                myListings.map((myListing, index) => <tr key={myListing._id}>
                                    <th>{index + 1}</th>
                                    <td>{myListing.title}</td>
                                    <td>{myListing.location}</td>
                                    <td>{myListing.rentamount}</td>
                                    <td>{myListing.roomtype}</td>
                                    <td>{myListing.phone}</td>
                                    <td>
                                        <span className='space-x-2'>
                                            <Link to={`/my_listing/${myListing._id}`}><button className='btn btn-primary' ><MdEditSquare /></button></Link>
                                            <button className='btn btn-primary' onClick={() => handleDelete(myListing._id)}><MdDelete /></button>
                                        </span>
                                    </td>
                                </tr>)
                            }
                        </tbody>
                    </table>
                </div>
            </div>
            <Footer></Footer>
        </>
    );
};

export default MyListings;