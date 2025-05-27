import React, { useContext } from 'react';
import { authContextData } from '../../Provider/AuthProvider';
import { Link, useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { updateProfile } from 'firebase/auth';
import { auth } from '../../firebase/firebase.config';
import { Slide } from 'react-awesome-reveal';

const SignUp = () => {

    const { handleUserSignUp, setUser, handleSignInWithGoogle } = useContext(authContextData);
    const navigate = useNavigate();

    const handleSignUp = e => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const photourl = e.target.photourl.value;
        const password = e.target.password.value;

        handleUserSignUp(name, email, photourl, password)
            .then((result) => {
                updateProfile(auth.currentUser, {
                    displayName: name,
                    photoURL: photourl
                }).then(() => {
                    setUser(result.user);
                    toast.success(`${result.user.displayName || "User"} — Account Created Successfully`);
                    navigate("/");
                }).catch(() => {
                    toast.error("Account created but failed to update profile.");
                });
            })
            .catch((error) => {
                const errorMessage = error.message;
                console.log(errorMessage);
            });


    }


    const handleLoginWithGoogle = () => {
        handleSignInWithGoogle()
            .then((result) => {
                toast.success(`${result.user.displayName || "User"} — Logged in successfully!`);
                setUser(result.user);
                navigate("/");
            }).catch((error) => {
                console.log(error.message);
                toast.error("Something went wrong. Please try again.");
            });
    }

    return (
        <div className='sec-gap'>
            <form onSubmit={handleSignUp} className='mx-auto max-w-[600px] p-4 md:p-5 lg:p-6 border rounded-2xl'>
                <Slide>
                    <h2><span className='text-yellow-400'>Sign Up </span>Form</h2>
                </Slide>
                <div className='space-y-4'>
                    <input type="text" name='name' placeholder="Name" className="input w-full" required />
                    <input type="email" name='email' placeholder="Email" className="input w-full" required />
                    <input type="text" name='photourl' placeholder="Photo URL" className="input w-full" required />
                    <input type="password" name='password' placeholder="Password" className="input w-full" required />
                    <button type='submit' className="btn btn-primary w-full">Submit</button>
                    <span className='text-center block'>Or</span>
                    <button onClick={handleLoginWithGoogle} className="btn bg-white text-black border-[#e5e5e5] w-full">
                        <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                        Sign Up with Google
                    </button>
                    <span className="text-center block">
                        Already have an account?
                        <Link to={"/login"} className="underline hover:no-underline"> Login</Link>
                    </span>
                </div>
            </form>
        </div>
    );
};

export default SignUp;