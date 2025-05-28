import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import Root from "../Pages/Root";
import NotFound from "../Pages/NotFound";
import Login from "../Pages/Login";
import Signup from "../Pages/Signup";
import PrivateRouter from "./PrivateRouter";
import MyListings from "../Pages/MyListings";
import AddToFindRoommate from "../Pages/AddToFindRoommate";
import BrowseListings from "../Pages/BrowseListings";
import Loading from "../component/Loading/Loading";
import BrowseListingDetails from "../component/BrowseListingDetails/BrowseListingDetails";
import MyListingUpdate from "../Pages/MyListingUpdate";


export const router = createBrowserRouter([
    {
        path: "/",
        element: <Root></Root>,
        children: [
            {
                index: true,
                element: <Home></Home>,
                loader: () => fetch("https://roommate-finder-server-weld.vercel.app/roommates"),
                hydrateFallbackElement: <Loading></Loading>
            },
            {
                path: "/login",
                element: <Login></Login>
            },
            {
                path: "/signup",
                element: <Signup></Signup>
            },
            {
                path: "/add_to_find_roommate",
                element: <PrivateRouter><AddToFindRoommate></AddToFindRoommate></PrivateRouter>
            },
            {
                path: "/my_listings",
                element: <PrivateRouter><MyListings></MyListings></PrivateRouter>,
                loader: () => fetch("https://roommate-finder-server-weld.vercel.app/roommates"),
                hydrateFallbackElement: <Loading></Loading>
            },
            {
                path: "/my_listing/:id",
                element: <PrivateRouter><MyListingUpdate></MyListingUpdate></PrivateRouter>,
                // loader: ({ params }) => fetch(`https://roommate-finder-server-weld.vercel.app/roommate/${params.id}`),
                loader: async ({ params }) => {
                    const res = await fetch(`https://roommate-finder-server-weld.vercel.app/roommate/${params.id}`);

                    if (!res.ok) {
                        throw new Response("Not Found", { status: 404 });
                    }

                    return res;
                },
                hydrateFallbackElement: <Loading></Loading>,
                errorElement: <NotFound></NotFound>,
            },
            {
                path: "/browse_listings",
                element: <BrowseListings></BrowseListings>,
                loader: () => fetch("https://roommate-finder-server-weld.vercel.app/roommates"),
                hydrateFallbackElement: <Loading></Loading>
            },
            {
                path: "/browse_listing/:id",
                element: <PrivateRouter> <BrowseListingDetails></BrowseListingDetails></PrivateRouter>,
                // loader: ({ params }) => fetch(`https://roommate-finder-server-weld.vercel.app/roommate/${params.id}`),
                loader: async ({ params }) => {
                    const res = await fetch(`https://roommate-finder-server-weld.vercel.app/roommate/${params.id}`);

                    if (!res.ok) {
                        throw new Response("Not Found", { status: 404 });
                    }

                    return res;
                },
                hydrateFallbackElement: <Loading></Loading>,
                errorElement: <NotFound></NotFound>,
            },
            {
                path: "*",
                element: <NotFound></NotFound>
            }
        ]
    },
    {
        path: "*",
        element: <NotFound></NotFound>
    }
]);

