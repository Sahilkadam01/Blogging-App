
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { blogRequest } from '../lib/blogApi';

const FeaturedpostHome = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    const fetchFeaturedBlogs = async () => {
      try {
        setLoading(true);

        const data = await blogRequest('?page=1&limit=4');

        if (active) {
          setBlogs(data.blogs || []);
          setError('');
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Unable to load featured blogs.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchFeaturedBlogs();

    return () => {
      active = false;
    };
  }, []);

  const getImage = (blog) => {
    return blog.coverImage || '/images/1.jpg';
  };

  const getBlogLink = (blog) => {
    return `/singlepost/${blog.slug || blog._id}`;
  };

  const getNumber = (index) => {
    return String(index + 1).padStart(2, '0');
  };

  if (loading) {
    return (
      <div className="feature-post">
        <p>Loading featured stories...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="feature-post">
        <p role="alert">{error}</p>
      </div>
    );
  }

  if (!blogs.length) {
    return (
      <div className="feature-post">
        <p>No featured blogs available yet.</p>
      </div>
    );
  }

  const featuredBlog = blogs[0];
  const otherBlogs = blogs.slice(1, 4);

  return (
    <div className="feature-post">

      {/* Latest Blog - Large Left Section */}
      <div className="feature-wrapper-left">
        <Link
          to={getBlogLink(featuredBlog)}
          className="featured-blog-link"
        >
          <img
            src={getImage(featuredBlog)}
            alt={featuredBlog.title}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = '/images/1.jpg';
            }}
          />

          <div className="image-deatils">
            <span>{getNumber(0)}</span>
            <span>{featuredBlog.category || 'General'}</span>
            <h1>{featuredBlog.title}</h1>
          </div>
        </Link>
      </div>

      {/* Other Three Latest Blogs - Right Section */}
      <div className="feature-wrapper-right">

        {otherBlogs.map((blog, index) => (
          <div
            className={`blogs image-${index + 1}`}
            key={blog._id}
          >
            <Link
              to={getBlogLink(blog)}
              className="featured-blog-link"
            >
              <img
                src={getImage(blog)}
                alt={blog.title}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = '/images/1.jpg';
                }}
              />

              <div className="image-deatils">
                <span>{getNumber(index + 1)}</span>
                <span>{blog.category || 'General'}</span>
                <h1>{blog.title}</h1>
              </div>
            </Link>
          </div>
        ))}

      </div>
    </div>
  );
};

export default FeaturedpostHome;
