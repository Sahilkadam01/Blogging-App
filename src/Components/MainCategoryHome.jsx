import React from 'react'
import { Link } from 'react-router-dom'

const MainCategoryHome = () => {
  return (
    <div className='blog-category'>
        <div className='category-items'>
            <Link className='links'>All Post</Link>
            <Link to='particals' className='links'>Web Design</Link>
            <Link to='postlisting' className='links'>Development</Link>
            <Link className='links'>Graphics Designing</Link>
            <Link to="singlepost" className='links'>UI/UX Design</Link>  
        </div>
    </div>
  )
}

export default MainCategoryHome