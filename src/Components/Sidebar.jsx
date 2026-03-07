import React from 'react'
import { Link } from 'react-router-dom'
import Search from './Search'

const Sidebar = () => {
  return (
    <div className='side-bar'>
        <div className='side-bar_header'>
        {/* <h4 className='search-sidebar'>Search</h4> */}
        {/* search bar */}
        <Search/>
        
        {/* filters */}
        <div className='filters-sidebar'>
            <h5>Filter</h5>
            <div className='filter-list'>
                <label><input type="radio" name='sort' value="newest"/> Newest</label>
                <label><input type="radio" name='sort' value="trending"/> Trending</label>
                <label><input type="radio" name='sort' value="recent"/> Recent</label>
                <label><input type="radio" name='sort' value="most-popular"/> Most-Popular</label>
                <label><input type="radio" name='sort' value="oldest"/> Oldest</label>
            </div>
        </div>


        {/* category */}
         <div className='categroy-sidebar'>
            <h5>Category</h5>
                                <div className='category-item'>
                                    <Link className="links" href='#'>Web development</Link>
                                    <Link className="links" href='#'>Web design</Link>
                                    <Link className="links" href='#'>Ui/Ux Designer</Link>
                                    <Link className="links" href='#'>AI/ML</Link>
                                    <Link className="links" href='#'>Technologies</Link>
                                </div>
         </div>

        </div>
    </div>
  )
}

export default Sidebar