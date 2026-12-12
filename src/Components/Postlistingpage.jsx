
import React, { useEffect, useState } from 'react';
import { useAuth } from '@clerk/react';
import { useNavigate } from 'react-router-dom';

import PostitemsList from './PostitemsList';
import Sidebar from './Sidebar';
import BacktoHomeBtn from './BacktoHomeBtn';

const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000'
).replace(/\/$/, '');

const Postlistingpage = () => {
  const { getToken, isLoaded, isSignedIn } = useAuth();
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(true);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const toggleRightPanel = () => {
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    const fetchBlogs = async () => {
      if (!isLoaded) return;

      if (!isSignedIn) {
        setBlogs([]);
        setError('Please login to view your blogs.');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError('');

        const token = await getToken();

        if (!token) {
          throw new Error('Unable to verify your login. Please login again.');
        }

        // Fetch only the logged-in author's blogs.
        // This includes both published blogs and drafts.
        const response = await fetch(
          `${API_URL}/api/blogs/my-blogs`,
          {
            method: 'GET',
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Unable to fetch your blogs.');
        }

        setBlogs(Array.isArray(data.blogs) ? data.blogs : []);

      } catch (err) {
        console.error('My blogs listing error:', err);
        setError(err.message || 'Something went wrong.');
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [isLoaded, isSignedIn, getToken]);

  const handleEditBlog = (blogId) => {
    navigate(`/blogwrite/${blogId}`);
  };

  return (
    <div className="postlistings">

      <BacktoHomeBtn />

      <h1>My Development Blogs</h1>

      <button
        className="open-close-btn"
        onClick={toggleRightPanel}
      >
        {isOpen ? 'Close' : 'Filter / Search'}
      </button>

      <div className="postlisting-body">

        <div className="postlisting-body-left postlisting-cont">

          {loading && (
            <p>Loading your blogs...</p>
          )}

          {!loading && error && (
            <p>{error}</p>
          )}

          {!loading && !error && blogs.length === 0 && (
            <p>You haven't created any blogs yet.</p>
          )}

          {!loading && !error && blogs.map((post) => (
            <div
              key={post._id}
              className="my-blog-item"
            >
              <PostitemsList post={post} />

              <div className="my-blog-actions">
                <span
                  className={`my-blog-status ${
                    post.status === 'published'
                      ? 'published'
                      : 'draft'
                  }`}
                >
                  {post.status === 'published' ? 'Published' : 'Draft'}
                </span>

                <button
                  type="button"
                  className="my-blog-edit-btn"
                  onClick={() => handleEditBlog(post._id)}
                >
                  Edit Blog
                </button>
              </div>
            </div>
          ))}

        </div>

        {isOpen && (
          <div className="postlisting-body-right postlisting-cont">
            <Sidebar />
          </div>
        )}

      </div>
    </div>
  );
};

export default Postlistingpage;
