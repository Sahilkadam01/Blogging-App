
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import ActionAuthor from './ActionAuthor';
import Search from './Search';
import Comments from './Comments';
import Sidebar from './Sidebar';
import BacktoHomeBtn from './BacktoHomeBtn';

const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000'
).replace(/\/$/, '');

const SinglepostPage = () => {
  const { idOrSlug } = useParams();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch selected blog
  useEffect(() => {
    const fetchSinglePost = async () => {
      try {
        setLoading(true);
        setError('');
        setPost(null);

        const response = await fetch(
          `${API_URL}/api/blogs/${encodeURIComponent(idOrSlug)}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Blog not found.');
        }

        setPost(data.blog || data.data || data);

      } catch (err) {
        console.error('Single blog error:', err);
        setError(err.message || 'Unable to load blog.');
      } finally {
        setLoading(false);
      }
    };

    if (idOrSlug) {
      fetchSinglePost();
    }
  }, [idOrSlug]);

  // Loading state
  if (loading) {
    return (
      <div className="single-post">
        Loading blog...
      </div>
    );
  }

  // Error state
  if (error || !post) {
    return (
      <div className="single-post">
        <p>{error || 'Blog not found.'}</p>
        <Link to="/postlisting">Back to Blogs</Link>
      </div>
    );
  }

  // Author information comes from the backend.
  // Backend fetches the original author using post.authorId.
  const authorName = post.authorName || 'Laspiran';

  const authorImage =
    post.authorImage || './images/1.jpg';

  const formattedDate = post.createdAt
    ? new Date(post.createdAt).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
    : '';

  return (
    <div className="single-post">

      <BacktoHomeBtn />

      {/* Upper Section */}
      <div className="singlepost-upper">

        <div className="singlepost-upper-left">
          {/* Keep your existing upper-section content here if needed */}
        </div>

        <div className="single-post-right">

          {post.coverImage && (
            <img
              src={post.coverImage}
              alt={post.title || 'Blog cover'}
            />
          )}

        </div>

      </div>

      {/* Lower Section */}
      <div className="single-post-lower">

        <div className="single-post-lower-left">
          

          <h1>{post.title}</h1>

          <h3>{post.description}</h3>

          {/* Blog Content */}
          <div
            className="blog-content"
            dangerouslySetInnerHTML={{
              __html: post.content || '',
            }}
          />

          {/* Author Details */}
          <div className="lower-post-author-details">

            <span>Written By</span>

            <span className="links">
              {authorName}
            </span>

            <span>On </span>



            <span>{formattedDate}</span>

          </div>

        </div>

        {/* Author Sidebar */}
        <div className="single-post-lower-right">

          <h4 className="author">Author</h4>

          <div className="author-profile">

            <img
              src={authorImage}
              alt={authorName}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = './images/1.jpg';
              }}
            />

            <h4 className="author-name">
              {authorName}
            </h4>

          </div>

          <p>
            {post.authorBio || 'Blog author'}
          </p>

          <div className="author-category">

            <h5>Category</h5>

            <div className="post-categorys">

              <Link className="links" to="#">
                {post.category}
              </Link>

            </div>

          </div>

          <div className="author-social-links action-wrap">
             <h5>Social Links</h5>

            <Link target="_blank" to="https://facebook.com">
              <button className="action" type="button">
                <svg
                  className="action-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 320 512"
                  height="1.6em"
                  fill="#ffffff"
                  style={{ backgroundColor: "#1877F2" }}
                >
                  <path d="M279.14 288l14.22-92.66h-88.91V135.2c0-25.35 12.42-50.06 52.24-50.06H297V6.26S260.36 0 225.36 0C152.77 0 105.1 44.38 105.1 124.72v70.62H24.5V288h80.6v224h99.2V288z" />
                </svg>

                <span className="action-content" data-content="f"></span>
              </button>
            </Link>

            <Link target="_blank" to="https://linkedin.com">



              <button className="action" type="button">
                <svg
                  className="action-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 448 512"
                  height="1.6em"
                  fill="#ffffff"
                  style={{
                    backgroundColor: "#0a66c2",
                    borderRadius: "50%",
                    padding: "8px",
                    boxSizing: "border-box"
                  }}
                >
                  <path d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z" />
                </svg>

                <span className="action-content" data-content="in"></span>
              </button>

            </Link>

            <Link target="_blank" to="https://x.com">
              <button class="action" type="button">
                <svg
                  class="action-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  stroke-linejoin="round"
                  stroke-linecap="round"
                  stroke-width="2"
                  stroke="currentColor"
                  fill="none"
                >
                  <path d="M4 4l11.733 16h4.267l-11.733 -16z"></path>
                  <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"></path>
                </svg>
                <span class="action-content" data-content="x"></span>
              </button>
            </Link>
            <div class="backdrop"></div>
          </div>

          {/* <ActionAuthor /> */}

          

          {/* <Search /> */}

        </div>

      </div>

      {/* Comments */}
      <Comments blogId={post._id} />

    </div>
  );
};

export default SinglepostPage;
