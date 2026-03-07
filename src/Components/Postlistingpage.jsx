import React, { useState } from 'react'
import PostitemsList from './PostitemsList'
import Sidebar from './Sidebar'
import { Prev } from 'react-bootstrap/esm/PageItem'
import BacktoHomeBtn from './BacktoHomeBtn'
import Hooks from './Hooks'




const Postlistingpage = () => {

  const [isOpen, setIsOpen] = useState(true)

  const toggleRightPanel = () => {
    setIsOpen(prev => !prev);
  };

  return (
    <div className='postlistings'>
      <Hooks/>
      <BacktoHomeBtn/>
      
      {/* <Particalsbackground/> */}
      <h1>Development Blogs</h1>
      <button className="open-close-btn" onClick={toggleRightPanel}>
        {isOpen ? 'Close' : 'Filter / Search'}
      </button>
      <div className='postlisting-body'>
        <div className='postlisting-body-left postlisting-cont'>
          <PostitemsList />
          <PostitemsList />
          <PostitemsList />
          <PostitemsList />
          <PostitemsList />
          <PostitemsList />
        </div>

        {isOpen &&
          <div className='postlisting-body-right postlisting-cont'>
            <Sidebar />
          </div>
        }

      </div>
    </div>
  )
}

export default Postlistingpage