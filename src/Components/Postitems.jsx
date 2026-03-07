import React from 'react'
import PostitemsList from './PostitemsList'
import { Link } from 'react-router-dom'
import Particals from './Particals'

const Postitems = () => {
  return (
    <div className='post-items'>
        {/* <Particals/> */}
        <PostitemsList/>
        <PostitemsList/>
        <PostitemsList/>
        <PostitemsList/>
        <PostitemsList/>
        <PostitemsList/>
        <PostitemsList/>
    </div>
  )
}

export default Postitems