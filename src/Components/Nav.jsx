import React from 'react'
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'
import { Show } from "@clerk/react";
import { IoClose, IoMenu } from "react-icons/io5";

const Nav = () => {

    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };




    return (
        <>
            <div className='navbar-cont'>

                <div className= 'navbar-wrapper'>
                    <div className='logo-section'>
                        {/* <img className='logo-image' src='./images/logo1.jpg' /> */}
                        <h1>Laspiran Ka Peer</h1>
                    </div>

                    <div className='nav-links'>
                        <ul>
                            <li>
                                <Link to='/' className='nav-items links'>Home</Link>

                            </li>

                            <li>
                                <Link to='register' className='nav-items links'>Register</Link>

                            </li>

                            <li>
                                <Link to='post' className='nav-items links'>Posts</Link>

                            </li>
                            <li>
                                <Link to='singlepost' className='nav-items links'>Popular-Posts</Link>

                            </li>
                            <li>
                                <Show when="signed-out">
                                    <Link to='loginpage' className='login-btn'>Log in
                                        <div class="arrow-wrapper">
                                            <div class="arrow"></div>
                                        </div>
                                    </Link>
                                </Show>
                            </li>
                        </ul>
                    </div>
                    <div className='close-icon'><IoClose /></div>
                    <div className='menu-icon' onClick={toggleMenu}><IoMenu /></div>
                </div>

                {/* second header */}
                {/* <div className={'navbar-wrapper header'}>
                <div className='logo-section logo'> */}
                {/* <img src='logo.png' /> */}
                {/* <h1>Laspiran Ka Peer</h1>
                </div>

                <div className='nav-links'>
                    <ul className='linkssss'>
                        <li>
                            <Link to='/' className='nav-items links link-items'>Home</Link>

                        </li>

                        <li>
                            <Link to='register' className='nav-items links link-items'>Register</Link>

                        </li>

                        <li>
                            <Link to='post' className='nav-items links link-items'>Posts</Link>

                        </li>
                        <li>
                            <Link to='singlepost' className='nav-items links link-items'>Popular-Posts</Link>

                        </li>
                        <li>
                            <SignedOut>
                                <Link to='loginpage' className='login-btn link-items'>Log in
                                    <div class="arrow-wrapper">
                                        <div class="arrow"></div>
                                    </div>
                                </Link>
                            </SignedOut>
                        </li>
                    </ul>
                </div>
                <div className='close-icon'><IoClose /></div>
                <div className='menu-icon' onClick={toggleMenu}><IoMenu /></div>
            </div> */}

                {/* mobile menu */}
                <div className={`nav-links mobile-menu ${isOpen ? 'open' : ''}`}>
                    <ul>
                        <li>
                            <Link to='/' className='nav-items links'>Home</Link>

                        </li>

                        <li>
                            <Link to='register' className='nav-items links'>Register</Link>

                        </li>

                        <li>
                            <Link to='post' className='nav-items links'>Posts</Link>

                        </li>
                        <li>
                            <Link to='singlepost' className='nav-items links'>Popular-Posts</Link>

                        </li>
                        <li>
                            <Show when="signed-out">
                                <Link to='loginpage' className='login-btn'>Log in
                                    <div class="arrow-wrapper">
                                        <div class="arrow"></div>
                                    </div>
                                </Link>
                            </Show>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    );
}

export default Nav