import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css';
import './Components/Blogwrite.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {createBrowserRouter, RouterProvider, Route, Link,} from "react-router-dom";
import HomePage from './Components/HomePage.jsx';
import Postitems from './Components/Postitems.jsx';
import Mainlayout from './Layout/Mainlayout.jsx';
import RegisterPage from './Components/RegisterPage.jsx';
import LoginPage from './Components/LoginPage.jsx';
import SignupPage from './Components/SignupPage.jsx';
import { ClerkProvider } from '@clerk/clerk-react'
import SinglepostPage from './Components/SinglepostPage.jsx';
import Blogwrite from './Components/Blogwrite.jsx';
import Postlistingpage from './Components/Postlistingpage.jsx';
import Particalsbackground from './Components/Particalsbackground.jsx';

const router = createBrowserRouter([
{
    element:<Mainlayout/>,
    children:[
  {
    path: "/",
    element:<HomePage/>
  },
  {
    path: "post",
    element:<Postitems/>,
  },
  {
    path: "signup",
    element:<SignupPage/>,
  },
  {
    path: "register",
    element:<RegisterPage/>,
  },
  {
    path: "loginpage",
    element:<LoginPage/>,
  },
  {
    path: "singlepost",
    element:<SinglepostPage/>,
  },
  {
    path:"blogwrite",
    element:<Blogwrite/>,
  },
  {
    path:'postlisting',
    element:<Postlistingpage/>,
  },

  
]}]);

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing Publishable Key")
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
    <RouterProvider router={router} />
    </ClerkProvider>
  </StrictMode>
)
