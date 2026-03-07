import React from 'react'
import { IoBookmarkSharp, IoTrashBin } from "react-icons/io5";


const ActionAuthor = () => {
  return (
    <div className='author-action'>
        <h4 className='action'>Action</h4>
        <div className='author-post-delete-save'>
           <p> <i className='save-icon'><IoBookmarkSharp /></i> Save this post</p>
           <p> <i className='delete-icon'><IoTrashBin /></i> Delete this post</p>
        </div>
    </div>
  )
}

export default ActionAuthor