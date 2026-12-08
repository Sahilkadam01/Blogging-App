
import React from 'react';

const Comment = ({ comment, currentUserId, onDelete, deleting }) => {
    if (!comment) return null;

    const formattedDate = comment.createdAt
        ? new Date(comment.createdAt).toLocaleString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
        })
        : '';

    const isOwner = currentUserId === comment.authorId;

    return (
        <div className="comment-box">
            <div className="comment-wrapper">

                <div className="upper">
                    <img
                        src={comment.authorImage || '/images/1.jpg'}
                        alt={comment.authorName || 'User'}
                        onError={(event) => {
                            event.currentTarget.src = '/images/1.jpg';
                        }}
                    />

                    <span className="links">
                        {comment.authorName || 'Anonymous'}
                    </span>

                    <span>{formattedDate}</span>

                    {isOwner && (
                        <button
                            type="button"
                            className="comment-delete-btn"
                            onClick={() => onDelete(comment._id)}
                            disabled={deleting}
                        >
                            {deleting ? 'Deleting...' : 'Delete'}
                        </button>
                    )}
                </div>

                <div className="lower">
                    <p>{comment.text}</p>
                </div>

            </div>
        </div>
    );
};

export default Comment;
