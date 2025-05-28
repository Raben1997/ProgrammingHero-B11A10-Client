import React, { useContext, useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import { Slide } from 'react-awesome-reveal';
import { AiFillLike } from 'react-icons/ai';
import { authContextData } from '../../Provider/AuthProvider';
import Swal from 'sweetalert2';

const BrowseListingDetails = () => {

    const { user } = useContext(authContextData);

    const listingDetails = useLoaderData();
    const [likeCount, setLikeCount] = useState(listingDetails.like);
    const [likeClick, setLikeClick] = useState(false);

    // console.log(listingDetails,user);
    // console.log(listingDetails.useremail,user.email);


    



    const handleLikeCount = () => {
        fetch(`https://roommate-finder-server-weld.vercel.app/roommate/like/${listingDetails._id}`, {
            method: "PATCH"
        })
            .then(res => res.json())
            .then(() => {
                // console.log(data);
                setLikeClick(true);
                setLikeCount(likeCount + 1);
            })
    }


    // const handleSameUserLike = () => {
    //     Swal.fire({
    //         icon: "error",
    //         title: "Oops...",
    //         text: "You cannot like your own post.",
    //     });
    // }


    return (
        <>
            <Navbar></Navbar>
            <div className='sec-gap'>
                <Slide>
                    <h2 className='text-center'><span className='text-yellow-400'>{likeCount}</span>  People Interested</h2>
                </Slide>
                <div className='mx-auto max-w-[600px] p-4 md:p-5 lg:p-6 border rounded-2xl'>
                    <Slide>
                        <h2>Browse Listing<span className='text-yellow-400'> Details</span></h2>
                    </Slide>
                    <h5 className='pb-2 md:pb-3'>Title : {listingDetails.title}</h5>
                    <p><b>Location :</b> {listingDetails.location}</p>
                    <p><b>Rent Amount :</b> {listingDetails.rentamount}</p>
                    <p><b>Room Type :</b> {listingDetails.roomtype}</p>
                    <p><b>Lifestyle Preferences :</b> {listingDetails.lifestylepreferences}</p>
                    <p><b>Availability :</b> {listingDetails.availability == 'yes' ? "Available" : "Not Available"}</p>
                    <p><b>Description :</b> {listingDetails.description}</p>
                    <p><b>Likes : </b><span className='inline-block pr-4'>{likeCount}</span>
                        {
                            listingDetails.useremail !== user.email ? <button onClick={handleLikeCount} className='btn btn-primary'><AiFillLike /></button> : ""
                        }
                    </p>
                    {
                        likeClick === true && <p><b>Contact :</b> {listingDetails.phone}</p>
                    }
                    {
                        listingDetails.useremail === user.email && <p className='hidden'><b>Contact :</b> {listingDetails.phone}</p>
                    }
                    <Link to={"/browse_listings"} className='btn btn-primary mt-3 mt-4'>Back to Browse Listings</Link>
                </div>
            </div>
            <Footer></Footer>
        </>
    );
};

export default BrowseListingDetails;