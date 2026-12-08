
import React, { useEffect, useState } from 'react';
import PostitemsList from './PostitemsList';
import Sidebar from './Sidebar';
import BacktoHomeBtn from './BacktoHomeBtn';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Postlistingpage = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const toggleRightPanel = () => {
    setIsOpen(prev => !prev);
  };

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(
          `${API_URL}/api/blogs?status=published`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Unable to fetch blogs.');
        }

        const blogList = Array.isArray(data)
          ? data
          : data.blogs || data.data || [];

        setBlogs(blogList);

      } catch (err) {
        console.error('Blog listing error:', err);
        setError(err.message || 'Something went wrong.');
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div className='postlistings'>

      <BacktoHomeBtn />

      {/* <Particalsbackground/> */}

      <h1>Development Blogs</h1>

      <button
        className="open-close-btn"
        onClick={toggleRightPanel}
      >
        {isOpen ? 'Close' : 'Filter / Search'}
      </button>

      <div className='postlisting-body'>

        <div className='postlisting-body-left postlisting-cont'>

          {loading && (
            <p>Loading blogs...</p>
          )}

          {!loading && error && (
            <p>{error}</p>
          )}

          {!loading && !error && blogs.length === 0 && (
            <p>No published blogs available.</p>
          )}

          {!loading && !error && blogs.map((post) => (
            <PostitemsList
              key={post._id}
              post={post}
            />
          ))}

        </div>

        {isOpen && (
          <div className='postlisting-body-right postlisting-cont'>
            <Sidebar />
          </div>
        )}

      </div>
    </div>
  );
};

export default Postlistingpage;
