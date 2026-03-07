import React from 'react'
import { useState } from 'react';

const PostitemsList = () => {

    const [hovered, setHovered] = useState(false);

    return (

      <>
        <div
          className="card3d-container"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >

          <div className={`card3d ${hovered ? 'flipped' : ''}`}>
            {/* Front: Image */}
            <div className="card-front">
              <img src="./images/1.jpg" alt="Shoe" />
              <h1>Sahil kadam</h1>
            </div>

            {/* Back: Details */}
            <div className="card-back">
              <h1>Post Title</h1>
              <div className='post-date'>
                <p>Posted By Jhon Deo <mark>On Monday</mark></p>
              </div>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti consequuntur iure omnis laboriosam quae fugit asperiores nulla accusamus libero? Ipsum error esse sequi cum suscipit atque velit repudiandae, modi voluptatum.</p>
              <button className='btn btn-primary'>Read More</button>
            </div>
          </div>
        </div>
      </>



      // <div className='post-list-items'>
      //     <img src='/images/1.jpg'></img>
      //     <div className='post-list-items-details'>
      //         {/* <h2>Post 1</h2> */}
      //         <h1>Post Title</h1>
      //         <div className='post-date'>
      //             <p>Posted By Jhon Deo <mark>On Monday</mark></p>
      //         </div>
      //         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti consequuntur iure omnis laboriosam quae fugit asperiores nulla accusamus libero? Ipsum error esse sequi cum suscipit atque velit repudiandae, modi voluptatum.</p>
      //         <button className='btn btn-primary'>Read More</button>
      //     </div>
      // </div>
    )
  }

  export default PostitemsList