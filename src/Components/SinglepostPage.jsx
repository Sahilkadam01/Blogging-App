
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ActionAuthor from './ActionAuthor';
import Search from './Search';
import Comments from './Comments';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const SinglepostPage = () => {
  const { idOrSlug } = useParams();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSinglePost = async () => {
      try {
        setLoading(true);
        setError('');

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

  if (loading) {
    return <div className="single-post">Loading blog...</div>;
  }

  if (error || !post) {
    return (
      <div className="single-post">
        <p>{error || 'Blog not found.'}</p>
        <Link to="/postlisting">Back to Blogs</Link>
      </div>
    );
  }

  const formattedDate = post.createdAt
    ? new Date(post.createdAt).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '';

  return (
    <div className='single-post'>

      <div className='singlepost-upper'>

        <div className='singlepost-upper-left'>

          <h1>{post.title}</h1>

          <span>Written By </span>

          <Link className='links'>
            {post.authorName || 'Laspiran'}
          </Link>

          <span> On </span>

          <Link className='links'>
            {post.category}
          </Link>

          <span>{formattedDate}</span>

          <p>{post.description}</p>

        </div>

        <div className='single-post-right'>
          {post.coverImage && (
            <img
              src={post.coverImage}
              alt={post.title}
            />
          )}
        </div>

      </div>

      <div className='single-post-lower'>

        <div className='single-post-lower-left'>

          {/* ReactQuill blog content */}
          <div
            className="blog-content"
            dangerouslySetInnerHTML={{
              __html: post.content || '',
            }}
          />

          <div className='lower-post-author-details'>
            <span>Written By</span>

            <Link className='links'>
              {post.authorName || 'Laspiran'}
            </Link>

            <span>On</span>

            <Link className='links'>
              {post.category}
            </Link>

            <span>{formattedDate}</span>
          </div>

        </div>

        <div className='single-post-lower-right'>

          <h4 className='author'>Author</h4>

          <div className='author-profile'>
            <img
              src={post.authorImage || './images/1.jpg'}
              alt={post.authorName || 'Author'}
            />

            <h4 className='author-name'>
              {post.authorName || 'Laspiran'}
            </h4>
          </div>

          <p>
            {post.authorBio || 'Blog author'}
          </p>

          <div className='author-social-links'>
            <Link to="#"><img src='./images/facebook.svg' alt="Facebook" /></Link>
            <Link to="#"><img src='./images/instagram.svg' alt="Instagram" /></Link>
            <Link to="#"><img src='./images/linkedin.svg' alt="LinkedIn" /></Link>
            <Link to="#"><img src='./images/twitter.svg' alt="Twitter" /></Link>
          </div>

          <ActionAuthor />

          <div className='author-category'>
            <h5>Category</h5>

            <div className='post-categorys'>
              <Link className="links" to="#">
                {post.category}
              </Link>
            </div>
          </div>

          <Search />

        </div>

      </div>
<Comments blogId={post._id} />

    </div>
  );
};

export default SinglepostPage;
