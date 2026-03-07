import React from 'react'
import { SignUp, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";
import BacktoHomeBtn from './BacktoHomeBtn';


const RegisterPage = () => {
  return (
    <>
    <div className='back-btn'>
      <BacktoHomeBtn/>
    </div>
    <div className='login-page'>
      
      <SignUp signInUrl='/loginpage'/>
      </div>
    </>
    
  )
}

export default RegisterPage