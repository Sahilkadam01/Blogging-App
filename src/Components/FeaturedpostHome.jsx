import React from 'react'
// import images from '..//public/images'

const FeaturedpostHome = () => {
  return (
    <div className='feature-post'>
        <div className='feature-wrapper-left'>
            <img src='./images/1.jpg'/>
            <div className='image-deatils'>
                <span>01</span>
                <span>Nature</span>
                <h1>Laspiran Ka Peer</h1>
            </div>
        </div>

        <div className='feature-wrapper-right'>
              <div className='blogs image-1'>
                 <img src='./images/2.jpg'/>
                 <div className='image-deatils'>
                <span>01</span>
                <span>Nature</span>
                <h1>Laspiran Ka Peer</h1>
            </div>
              </div>
              <div className='blogs image-2'>
                 <img src='./images/3.jpg'/>
                 <div className='image-deatils'>
                <span>01</span>
                <span>Nature</span>
                <h1>Laspiran Ka Peer</h1>
            </div>
              </div>
              <div className='blogs image-3'>
                 <img src='./images/4.jpg'/>
                 <div className='image-deatils'>
                <span>01</span>
                <span>Nature</span>
                <h1>Laspiran Ka Peer</h1>
            </div>
              </div>
        </div>
    </div>
  )
}

export default FeaturedpostHome