
import React, { useEffect, useState } from 'react';
import PostitemsList from './PostitemsList';
import BacktoHomeBtn from '../Components/BacktoHomeBtn'


const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Postitems = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(`${API_URL}/api/blogs?status=published`);

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Unable to fetch blogs.');
        }

        // Supports either { blogs: [...] } or a direct array response
        const blogList = Array.isArray(data)
          ? data
          : data.blogs || data.data || [];

        setBlogs(blogList);

      } catch (err) {
        console.error('Fetch blogs error:', err);
        setError(err.message || 'Something went wrong.');
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <>
     <BacktoHomeBtn/>
    <div className="post-items">
     

      {loading && <p>Loading blogs...</p>}

      {!loading && error && (
        <p>{error}</p>
      )}

      {!loading && !error && blogs.length === 0 && (
        <p>No blogs published yet.</p>
      )}

      {!loading && !error && blogs.map((post) => (
        <PostitemsList
          key={post._id}
          post={post}
        />
      ))}

    </div>
    </>
  );
};

export default Postitems;
