import React from 'react';
import Navbar from '../component/Navbar/Navbar';
import Footer from '../component/Footer/Footer';
import { Link, useLoaderData } from 'react-router';
import { Slide } from 'react-awesome-reveal';

const BrowseListings = () => {
    
    const listings = useLoaderData();
    

    return (
        <>
            <Navbar></Navbar>
            <div className='sec-gap'>
                <Slide>
                    <h2>Browse <span className='text-yellow-400'>Listing</span></h2>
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
                                <th>Contact</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                listings.map((listing, index) => <tr key={index}>
                                    <th>{index + 1}</th>
                                    <td>{listing.title}</td>
                                    <td>{listing.location}</td>
                                    <td>{listing.rentamount}</td>
                                    <td>{listing.phone}</td>
                                    <td><Link className='btn btn-primary' to={`/browse_listing/${listing._id}`}>Show Details</Link></td>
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

export default BrowseListings;