
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUser, useClerk } from '@clerk/react';
import { IoClose, IoMenu } from 'react-icons/io5';

const Nav = () => {
    const [isOpen, setIsOpen] = useState(false);

    const { isLoaded, isSignedIn, user } = useUser();
    const { signOut } = useClerk();
    const navigate = useNavigate();

    const toggleMenu = () => {
        setIsOpen((prev) => !prev);
    };

    const closeMenu = () => {
        setIsOpen(false);
    };

    const handleLogout = async () => {
        try {
            closeMenu();
            await signOut({ redirectUrl: '/loginpage' });
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    const userName =
        user?.fullName ||
        user?.username ||
        user?.firstName ||
        'User';

    const userEmail =
        user?.primaryEmailAddress?.emailAddress || '';

    const ProfileSection = () => (
        <div className="nav-profile">
            <img
                className="nav-profile-image"
                src={user?.imageUrl}
                alt={userName}
            />

            <div className="nav-profile-details">
                <span className="nav-profile-name">{userName}</span>
                <span className="nav-profile-email">{userEmail}</span>
            </div>

            <button
                type="button"
                className="nav-logout-btn"
                onClick={handleLogout}
            >
                Logout
            </button>
        </div>
    );

    const LoginLink = () => (
        <Link
            to="/loginpage"
            className="login-btn"
            onClick={closeMenu}
        >
            Log in
            <div className="arrow-wrapper">
                <div className="arrow"></div>
            </div>
        </Link>
    );

    return (
        <div className="navbar-cont">
            <div className="navbar-wrapper">

                <div className="logo-section">
                    <h1>Laspiran Ka Peer</h1>
                </div>

                {/* Desktop Navigation */}
                <div className="nav-links">
                    <ul>
                        <li>
                            <Link
                                to="/"
                                className="nav-items links"
                                onClick={closeMenu}
                            >
                                Home
                            </Link>
                        </li>

                        {!isSignedIn && (
                            <li>
                                <Link
                                    to="/register"
                                    className="nav-items links"
                                    onClick={closeMenu}
                                >
                                    Register
                                </Link>
                            </li>
                        )}

                        <li>
                            <Link
                                to="/post"
                                className="nav-items links"
                                onClick={closeMenu}
                            >
                                Posts
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/singlepost"
                                className="nav-items links"
                                onClick={closeMenu}
                            >
                                Popular-Posts
                            </Link>
                        </li>

                        {isLoaded && (
                            <li>
                                {isSignedIn ? (
                                    <ProfileSection />
                                ) : (
                                    <LoginLink />
                                )}
                            </li>
                        )}
                    </ul>
                </div>

                {/* Mobile Menu Icons */}
                <div
                    className="close-icon"
                    onClick={toggleMenu}
                >
                    <IoClose />
                </div>

                <div
                    className="menu-icon"
                    onClick={toggleMenu}
                >
                    <IoMenu />
                </div>
            </div>

            {/* Mobile Navigation */}
            <div className={`nav-links mobile-menu ${isOpen ? 'open' : ''}`}>
                <ul>
                    <li>
                        <Link
                            to="/"
                            className="nav-items links"
                            onClick={closeMenu}
                        >
                            Home
                        </Link>
                    </li>

                    {!isSignedIn && (
                        <li>
                            <Link
                                to="/register"
                                className="nav-items links"
                                onClick={closeMenu}
                            >
                                Register
                            </Link>
                        </li>
                    )}

                    <li>
                        <Link
                            to="/post"
                            className="nav-items links"
                            onClick={closeMenu}
                        >
                            Posts
                        </Link>
                    </li>

                    <li>
                        <Link
                            to="/singlepost"
                            className="nav-items links"
                            onClick={closeMenu}
                        >
                            Popular-Posts
                        </Link>
                    </li>

                    {isLoaded && (
                        <li>
                            {isSignedIn ? (
                                <ProfileSection />
                            ) : (
                                <LoginLink />
                            )}
                        </li>
                    )}
                </ul>
            </div>
        </div>
    );
};

export default Nav;
