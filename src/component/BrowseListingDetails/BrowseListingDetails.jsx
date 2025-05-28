import React, { useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import { Slide } from 'react-awesome-reveal';
import { AiFillLike } from 'react-icons/ai';

const BrowseListingDetails = () => {

    const [likeCount, setLikeCount] = useState(0);
    const listingDetails = useLoaderData();
    // console.log(listingDetails);

    const handleLikeCount = () => {
        setLikeCount(likeCount + 1);
    }

    return (
        <>
            <Navbar></Navbar>
            <div className='sec-gap'>
                <div className='mx-auto max-w-[600px] p-4 md:p-5 lg:p-6 border rounded-2xl'>
                    <Slide>
                        <h2>Browse Listing<span className='text-yellow-400'> Details</span></h2>
                    </Slide>
                    <h5 className='pb-2 md:pb-3'>Title : {listingDetails.title}</h5>
                    <p><b>Contact :</b> {listingDetails.phone}</p>
                    <p><b>Location :</b> {listingDetails.location}</p>
                    <p><b>Rent Amount :</b> {listingDetails.rentamount}</p>
                    <p><b>Room Type :</b> {listingDetails.roomtype}</p>
                    <p><b>Lifestyle Preferences :</b> {listingDetails.lifestylepreferences}</p>
                    <p><b>Availability :</b> {listingDetails.availability == 'yes' ? "Available" : "Not Available"}</p>
                    <p><b>Description :</b> {listingDetails.description}</p>
                    <p><b>Likes : </b><span className='inline-block pr-4'>{likeCount}</span>

                    
                    <button onClick={handleLikeCount} className='btn btn-primary'><AiFillLike /></button>

                    </p>
                    <Link to={"/browse_listings"} className='btn btn-primary mt-3 mt-4'>Back to Browse Listings</Link>
                </div>
            </div>
            <Footer></Footer>
        </>
    );
};

export default BrowseListingDetails;