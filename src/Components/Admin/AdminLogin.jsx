
import React, { useEffect } from 'react';
import { useClerk, useUser } from '@clerk/react';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

const AdminLogin = () => {
  const { isLoaded, isSignedIn, user } = useUser();
  const { signOut } = useClerk();
  const navigate = useNavigate();

  const adminUserId = (
    import.meta.env.VITE_ADMIN_CLERK_USER_ID || ''
  ).trim();

  const isAdmin =
    isLoaded &&
    isSignedIn &&
    Boolean(adminUserId) &&
    user?.id === adminUserId;

  useEffect(() => {
    if (!isLoaded) return;

    if (isAdmin) {
      navigate('/admin', { replace: true });
    }
  }, [isLoaded, isAdmin, navigate]);

  const handleLogin = () => {
    navigate('/loginpage?redirect_url=/admin-login');
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/admin-login', { replace: true });
  };

  if (!isLoaded) {
    return <div className="admin-login-page">Checking account...</div>;
  }

  if (!isSignedIn) {
    return (
      <div className="admin-login-page">
        <div className="admin-login-card">
          <h2>Administrator Login</h2>
          <p>Sign in with your authorized administrator account.</p>
          <button onClick={handleLogin}>Login with Clerk</button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="admin-login-page">
        <div className="admin-login-card">
          <h2>Access Denied</h2>
          <p>This account does not have administrator permissions.</p>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <h2>Administrator Login</h2>
        <p>Redirecting to dashboard...</p>
      </div>
    </div>
  );
};

export default AdminLogin;
