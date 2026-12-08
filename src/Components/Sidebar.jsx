
import React from 'react';
import { Link } from 'react-router-dom';
import Search from './Search';

const Sidebar = ({
  searchTerm = '',
  onSearchChange = () => {},
  sortBy = 'newest',
  onSortChange = () => {},
  selectedCategory = '',
  onCategoryChange = () => {},
}) => {

  const categories = [
    'Web development',
    'Web design',
    'Ui/Ux Designer',
    'AI/ML',
    'Technologies',
  ];

  return (
    <div className='side-bar'>
      <div className='side-bar_header'>

        {/* Search */}
        <Search
          value={searchTerm}
          onChange={onSearchChange}
        />

        {/* Filters */}
        <div className='filters-sidebar'>
          <h5>Filter</h5>

          <div className='filter-list'>

            <label>
              <input
                type="radio"
                name='sort'
                value="newest"
                checked={sortBy === 'newest'}
                onChange={(e) => onSortChange(e.target.value)}
              />
              Newest
            </label>

            <label>
              <input
                type="radio"
                name='sort'
                value="trending"
                checked={sortBy === 'trending'}
                onChange={(e) => onSortChange(e.target.value)}
              />
              Trending
            </label>

            <label>
              <input
                type="radio"
                name='sort'
                value="recent"
                checked={sortBy === 'recent'}
                onChange={(e) => onSortChange(e.target.value)}
              />
              Recent
            </label>

            <label>
              <input
                type="radio"
                name='sort'
                value="most-popular"
                checked={sortBy === 'most-popular'}
                onChange={(e) => onSortChange(e.target.value)}
              />
              Most-Popular
            </label>

            <label>
              <input
                type="radio"
                name='sort'
                value="oldest"
                checked={sortBy === 'oldest'}
                onChange={(e) => onSortChange(e.target.value)}
              />
              Oldest
            </label>

          </div>
        </div>

        {/* Categories */}
        <div className='categroy-sidebar'>
          <h5>Category</h5>

          <div className='category-item'>
            {categories.map((category) => (
              <Link
                key={category}
                className="links"
                to="#"
                onClick={(e) => {
                  e.preventDefault();
                  onCategoryChange(
                    selectedCategory === category ? '' : category
                  );
                }}
                aria-current={
                  selectedCategory === category ? 'true' : undefined
                }
              >
                {category}
              </Link>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
};

export default Sidebar;
