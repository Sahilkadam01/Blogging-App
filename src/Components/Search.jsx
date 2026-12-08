
import React, { useState } from 'react';
import { IoSearchSharp } from "react-icons/io5";

const Search = ({ value, onChange }) => {
  const [localSearch, setLocalSearch] = useState('');

  const isControlled = value !== undefined;

  const searchValue = isControlled ? value : localSearch;

  const handleSearch = (e) => {
    const newValue = e.target.value;

    if (isControlled) {
      onChange?.(newValue);
    } else {
      setLocalSearch(newValue);
    }
  };

  return (
    <div className='author-seacrh-area'>

      <h5>Search</h5>

      <div className="search-input-wrapper">

        <input
          type='search'
          placeholder='search post here...'
          value={searchValue}
          onChange={handleSearch}
        />

        <IoSearchSharp />

      </div>

    </div>
  );
};

export default Search;
