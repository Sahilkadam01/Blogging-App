
import React from 'react';
import { SignIn } from '@clerk/react';
import { useSearchParams } from 'react-router-dom';

const LoginPage = () => {
  const [searchParams] = useSearchParams();

  const redirectUrl = searchParams.get('redirect_url') || '/';

  return (
    <div className="login-page">
      <SignIn
        signUpUrl="/register"
        forceRedirectUrl={redirectUrl}
        fallbackRedirectUrl={redirectUrl}
      />
    </div>
  );
};

export default LoginPage;
