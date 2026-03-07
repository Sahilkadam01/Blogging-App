import React from 'react'
import MainCategoryHome from './MainCategoryHome'
import FeaturedpostHome from './FeaturedpostHome'
import Postitems from './Postitems'
import { Link } from 'react-router-dom'
// import Particalsbackground from './Particalsbackground'


const HomePage = () => {
  return (
    <main className='homepage'>
      {/* <Particalsbackground/> */}
      <div className='home-wrapper'>
        <div className='cont1'>
          <Link className="link" to='/'>Home</Link>
          <span className='dot'>|</span>
          <Link className="link" to='post'>Blog & Articles</Link>
        </div>

        <div className='cont2'>
          <div className='homepage-title'>
            <h1>Laspiran Ka Peer Don't Believe Any One Even On your Shadow Also.</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos, est accusantium molestiae porro quasi repellendus. Dolore officia voluptates aperiam id labore.</p>
          </div>
          <div className='animated-btn'>
            {/* <span>Add btn here</span> */}
            <svg viewBox="0 0 200 200" width="200" height="200" className="text-lg tracking-widest">
              <path
                id="circlePath"
                fill="none"
                d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
              />
              <text>
                <textPath className='texts' href="#circlePath" startOffset="0%" color='red'>
                  Write your story •
                </textPath>
                <textPath href="#circlePath" startOffset="50%">
                  Share your idea •
                </textPath>
              </text>
            </svg>

            <Link to="blogwrite">  <button className="absolute top-0 left-0 right-0 bottom-0 m-auto w-20 h-20 bg-blue-800 rounded-full flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                width="50"
                height="50"
                fill="none"
                stroke="white"
                strokeWidth="2"
              >
                <line x1="6" y1="18" x2="18" y2="6" />
                <polyline points="9 6 18 6 18 15" />
              </svg>
            </button>
            </Link>
          </div>
        </div>

      </div>
      <MainCategoryHome />
      <FeaturedpostHome />

      {/* Recent post items */}
      <div className='recent-post'>
        <h2>Recent Post</h2>
        <Postitems />
      </div>
    </main>
  )
}

export default HomePage