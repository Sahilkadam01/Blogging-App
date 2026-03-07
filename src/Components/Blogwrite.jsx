import React from 'react'
import ReactQuill from 'react-quill-new'
import 'react-quill-new/dist/quill.snow.css'
import "./Blogwrite.css"


const Blogwrite = () => {
  return (
    <>
    <main className='mainContainor'>
       <div className='blog-wrapper'>

            <h4 className='blog-heading'>Create New Post</h4>

             <div className='section1 add-image cont'>
                  <form>
                    <button className='cover-image-btn'>Add a cover image</button>
                    <input type="text" placeholder='My Journey....'/>
                  </form> 
             </div>

             <div className='section2 blog-listing cont'>
                <label htmlFor=''>Choose Category :</label>
                <select name="blog-category-list" id="blog-category">
                    <option value="Travel">Travel</option>
                    <option value="Food">Food</option>
                    <option value="Travel">Travel</option>
                    <option value="sketech">sketech</option>
                </select>
             </div>

             <div className='section3 blog-text-area cont'>
                 <textarea name='description' placeholder='Add Short Description Here'/>
             </div>
             <div className='section4 blog-description cont'>
                  <ReactQuill theme="snow"/>
             </div>
       </div>
    </main>
    </>
    
  )
}

export default Blogwrite