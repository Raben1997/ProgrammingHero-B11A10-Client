import React from 'react';
import { Link, useLoaderData } from 'react-router';
import { Fade, Slide } from 'react-awesome-reveal';
import { Typewriter } from 'react-simple-typewriter';

const FeaturedRoommates = () => {


    const listings = useLoaderData();
    const myListings = listings.filter(listing => listing.availability == "yes");
    // console.log(myListings);


    return (
        <div className='sec-gap'>
            <Slide>
                <h2><span className='text-yellow-400'>Featured </span>
                    <Typewriter
                        words={['Roommates', 'Roommates', 'Roommates', 'Roommates']}
                        loop={5}
                        cursor
                        cursorStyle='|'
                    />
                </h2>
            </Slide>
            <Fade cascade damping={1e-1}>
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
                            </tr>
                        </thead>
                        <tbody>
                            {
                                myListings.slice(0, 6).map((myListing, index) => <tr key={index}>
                                    <th>{index + 1}</th>
                                    <td>{myListing.title}</td>
                                    <td>{myListing.location}</td>
                                    <td>{myListing.rentamount}</td>
                                    <td>{myListing.roomtype}</td>
                                    <td>{myListing.phone}</td>
                                </tr>)
                            }
                        </tbody>
                    </table>
                </div>
            </Fade>
            <div className='text-center'>
                <Link to={"/browse_listings"}><button className='btn btn-primary mt-5 md:mt-8'>All Browse Listing</button></Link>
            </div>
        </div>
    );
};

export default FeaturedRoommates;