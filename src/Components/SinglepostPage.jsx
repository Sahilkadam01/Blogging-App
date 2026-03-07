import React from 'react'
import { Link } from 'react-router-dom'
import ActionAuthor from './ActionAuthor'
import Search from './Search'
import Comments from './Comments'

const SinglepostPage = () => {
  return (
    <div className='single-post'>
        <div className='singlepost-upper'>
            <div className='singlepost-upper-left'>
                <h1>Laspiran Ka Peer</h1>
                <span>Written By </span> <Link className='links'>Laspiran</Link> <span> On </span> <Link className='links'>Village</Link> <span>1 day ago</span>
                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aliquam perferendis reprehenderit sint dolorum possimus obcaecati quo voluptate id rem quam corporis animi, ipsa consectetur sapiente nobis cupiditate similique quasi odit.
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Possimus sit recusandae, minus pariatur aut libero quod quo hic. Voluptates vero, tenetur animi magni beatae doloremque alias voluptate doloribus culpa adipisci.
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Suscipit repellat commodi non cupiditate consectetur reprehenderit fugit rerum rem voluptatibus at, architecto quis expedita numquam quo nisi dolores adipisci laborum minima.
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid, itaque suscipit ad, iure laborum nobis, est nihil officiis quaerat quidem ullam magnam atque fuga eius voluptate! Beatae aut excepturi inventore?
                </p>
            </div>

            <div className='single-post-right'>
                <img src="./images/3.jpg" alt="sk" />
            </div>
        </div>

        <div className='single-post-lower'>
            <div className='single-post-lower-left'>
                 <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Possimus sit recusandae, minus pariatur aut libero quod quo hic. Voluptates vero, tenetur animi magni beatae doloremque alias voluptate doloribus culpa adipisci.
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Suscipit repellat commodi non cupiditate consectetur reprehenderit fugit rerum rem voluptatibus at, architecto quis expedita numquam quo nisi dolores adipisci laborum minima.
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid, itaque suscipit ad, iure laborum nobis, est nihil officiis quaerat quidem ullam magnam atque fuga eius voluptate! Beatae aut excepturi inventore?
                 </p>
                 
                 
                 <img src='./images/1.jpg'></img>

                 <div className='lower-post-author-details'>
                    <span>Written By</span> <Link className='links'>Laspiran</Link> <span>On</span> <Link className='links'>Village</Link> <span>2 Days ago</span>
                 </div>

                 <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Possimus sit recusandae, minus pariatur aut libero quod quo hic. Voluptates vero, tenetur animi magni beatae doloremque alias voluptate doloribus culpa adipisci.
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Suscipit repellat commodi non cupiditate consectetur reprehenderit fugit rerum rem voluptatibus at, architecto quis expedita numquam quo nisi dolores adipisci laborum minima.
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid, itaque suscipit ad, iure laborum nobis, est nihil officiis quaerat quidem ullam magnam atque fuga eius voluptate! Beatae aut excepturi inventore?
                 </p>
            </div>

            <div className='single-post-lower-right'>
                   <h4 className='author'>Author</h4>
                   <div className='author-profile'>
                    <img src='./images/1.jpg'></img>
                    <h4 className='author-name'>Laspiran</h4> 
                   </div>
                   <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Veritatis animi</p>
                   <div className='author-social-links'>
                    <Link href='#'><img src='./images/facebook.svg'></img></Link>
                    <Link href='#'><img src='./images/instagram.svg'></img></Link>
                    <Link href='#'><img src='./images/linkedin.svg'></img></Link>
                    <Link href='#'><img src='./images/twitter.svg'></img></Link>
                   </div>

                   <ActionAuthor/>

                   <div className='author-category'>
                    <h5>Category</h5>
                    <div className='post-categorys'>
                        <Link className="links" href='#'>Web development</Link>
                        <Link className="links" href='#'>Web design</Link>
                        <Link className="links" href='#'>Web development</Link>
                        <Link className="links" href='#'>Web developer</Link>
                        <Link className="links" href='#'>Web development</Link>
                    </div>
                   </div>
                   
                   <Search/>
            </div>
        </div>
        <Comments/>
    </div>
  )
}

export default SinglepostPage