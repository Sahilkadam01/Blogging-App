import React from 'react'
import { SignIn, Show, SignInButton, UserButton } from "@clerk/react";

const LoginPage = () => {
  return (
    <div className='login-page'>
      <SignIn signUpUrl='/register'/>
      </div>
  )
}

export default LoginPage