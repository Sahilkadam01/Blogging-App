import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useUser, useClerk } from '@clerk/react';
import {
    IoClose,
    IoMenu,
    IoChevronDown
} from 'react-icons/io5';

const Nav = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [loginOpen, setLoginOpen] = useState(false);

    // Online/offline status
    const [isOnline, setIsOnline] = useState(
        typeof navigator !== 'undefined'
            ? navigator.onLine
            : true
    );

    const { isLoaded, isSignedIn, user } = useUser();
    const { signOut } = useClerk();

    useEffect(() => {
        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    const adminUserId = (
        import.meta.env.VITE_ADMIN_CLERK_USER_ID || ''
    ).trim();

    const isAdmin =
        isLoaded &&
        isSignedIn &&
        user?.id === adminUserId &&
        adminUserId !== '';

    // Show profile only when Clerk is loaded,
    // the user is signed in, and the browser is online.
    const showProfile =
        isOnline && isLoaded && isSignedIn;

    const closeMenu = () => {
        setIsOpen(false);
        setLoginOpen(false);
    };

    const toggleMenu = () => {
        setIsOpen(prev => !prev);
        setLoginOpen(false);
    };

    const handleLogout = async () => {
        try {
            closeMenu();
            await signOut({
                redirectUrl: '/loginpage'
            });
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

    // User Profile
    const ProfileSection = () => (
        <div className="nav-profile">
            <img
                className="nav-profile-image"
                src={user?.imageUrl || '/images/1.jpg'}
                alt={userName}
                onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = '/images/1.jpg';
                }}
            />

            <div className="nav-profile-details">
                <span className="nav-profile-name">
                    {userName}
                </span>

                <span className="nav-profile-email">
                    {userEmail}
                </span>
            </div>

            <button
                type="button"
                className="nav-logout-btn"
                onClick={handleLogout}
            >
                <div class="sign"><svg viewBox="0 0 512 512"><path d="M377.9 105.9L500.7 228.7c7.2 7.2 11.3 17.1 11.3 27.3s-4.1 20.1-11.3 27.3L377.9 406.1c-6.4 6.4-15 9.9-24 9.9c-18.7 0-33.9-15.2-33.9-33.9l0-62.1-128 0c-17.7 0-32-14.3-32-32l0-64c0-17.7 14.3-32 32-32l128 0 0-62.1c0-18.7 15.2-33.9 33.9-33.9c9 0 17.6 3.6 24 9.9zM160 96L96 96c-17.7 0-32 14.3-32 32l0 256c0 17.7 14.3 32 32 32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-64 0c-53 0-96-43-96-96L0 128C0 75 43 32 96 32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32z"></path></svg></div>

                <div class="text">Logout</div>
            </button>
        </div>
    );

    // Login Dropdown
    const LoginDropdown = () => (
        <div className="nav-login-dropdown">
            <button
                type="button"
                className="login-btns super-button"
                onClick={() => setLoginOpen(prev => !prev)}
                aria-expanded={loginOpen}
                aria-label="Open login menu"
            >
                Login
                <svg fill="none" viewBox="0 0 24 24" class="arrow">
                    <path
                        stroke-linejoin="round"
                        stroke-linecap="round"
                        stroke-width="2"
                        stroke="currentColor"
                        d="M5 12h14M13 6l6 6-6 6"
                    ></path>
                </svg>
            </button>

            {loginOpen && (
                <div className="nav-login-menu">
                    <Link
                        to="/loginpage"
                        onClick={closeMenu}
                    >
                        Author Login
                    </Link>

                    <Link
                        to="/admin-login"
                        onClick={closeMenu}
                    >
                        Admin Login
                    </Link>
                </div>
            )}
        </div>
    );

    // Navigation Links
    const NavigationLinks = () => (
        <>
            <li>
                <Link
                    to="/"
                    className="nav-items links"
                    onClick={closeMenu}
                >
                    Home
                </Link>
            </li>

            {!showProfile && (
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
                    to="/post"
                    className="nav-items links"
                    onClick={closeMenu}
                >
                    Popular-Posts
                </Link>
            </li>

            {/* Always render Login/Profile */}

            {isAdmin && (
                <li>
                    <Link
                        to="/admin"
                        className="nav-items links"
                        onClick={closeMenu}
                    >
                        Admin Dashboard
                    </Link>
                </li>
            )}

            <li>
                {showProfile ? (
                    <ProfileSection />
                ) : (
                    <LoginDropdown />
                )}
            </li>


        </>
    );

    return (
        <div className="navbar-cont">
            <div className="navbar-wrapper">

                {/* Logo */}
                <div className="logo-section">
                    <Link to="/" onClick={closeMenu}>
                        <h1>Laspiran Ka Peer</h1>
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <div className="nav-links">
                    <ul>
                        <NavigationLinks />
                    </ul>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    type="button"
                    className="menu-icon"
                    onClick={toggleMenu}
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                >
                    {isOpen ? <IoClose /> : <IoMenu />}
                </button>

            </div>

            {/* Mobile Navigation */}
            <div
                className={`nav-links mobile-menu ${isOpen ? 'open' : ''
                    }`}
            >
                <ul>
                    <NavigationLinks />
                </ul>
            </div>
        </div>
    );
};

export default Nav;
