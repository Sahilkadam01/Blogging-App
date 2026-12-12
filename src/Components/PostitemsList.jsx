
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const PostitemsList = ({ post }) => {
  const [hovered, setHovered] = useState(false);

  // Avoid rendering an empty card
  if (!post) return null;

  const formattedDate = post.createdAt
    ? new Date(post.createdAt).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '';

  const plainDescription = (post.description || '')
    .replace(/<[^>]*>/g, '')
    .trim();

  return (
    <>
    
      <div
        className="card3d-container"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >

        
        <div className={`card3d ${hovered ? 'flipped' : ''}`}>

          {/* Front: Image */}
          <div className="card-front">
            <img
              src={post.coverImage || './images/1.jpg'}
              alt={post.title || 'Blog cover'}
            />
            <h1>{post.authorName || 'Laspiran'}</h1>
          </div>

          {/* Back: Details */}
          <div className="card-back">
            <h1>{post.title}</h1>

            <div className="post-date">
              <p>
                Posted By {post.authorName || 'Laspiran'}
                {formattedDate && (
                  <mark>On {formattedDate}</mark>
                )}
              </p>
            </div>

            <p>{plainDescription}</p>

            <Link
              to={`/singlepost/${post.slug || post._id}`}
              className="btn btn-primary"
            >
              Read More
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default PostitemsList;