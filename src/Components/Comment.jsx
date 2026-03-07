import React from 'react'
import { Link } from 'react-router-dom'


 const Comment = () => {
  return (
    <div className='comment-box'>
        <div className='comment-wrapper'>
            <div className='upper'>
                   <img src="/images/1.jpg" alt="laspiran" />
                   <Link className='links'>Laspiran</Link>
                   <span>2 days ago</span>
            </div>

            <div className='lower'>
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Illum enim quis debitis! Inventore, vel beatae rem quae tempora sint, iste voluptate, qui dolorum labore eaque perferendis corrupti incidunt ex quisquam!
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laudantium consequatur quos, rerum earum fugiat cum aliquam fuga autem nostrum, eos illo, rem provident cumque quisquam a necessitatibus dignissimos. Illo, obcaecati?
                </p>
            </div>
        </div>
    </div>
  )
}

export default Comment
