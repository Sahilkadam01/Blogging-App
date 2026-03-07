import React from 'react'
import { SignIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";

const LoginPage = () => {
  return (
    <div className='login-page'>
      <SignIn signUpUrl='/register'/>
      </div>
  )
}

export default LoginPage