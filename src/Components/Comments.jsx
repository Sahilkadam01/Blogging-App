
import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth, useUser } from '@clerk/react';
import Comment from './Comment';
import { blogRequest } from '../lib/blogApi';

const Comments = ({ blogId }) => {
    const { getToken, isSignedIn } = useAuth();
    const { user } = useUser();

    const [comments, setComments] = useState([]);
    const [text, setText] = useState('');
    const [loading, setLoading] = useState(true);
    const [posting, setPosting] = useState(false);
    const [deletingId, setDeletingId] = useState(null);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const fetchComments = useCallback(async () => {
        if (!blogId) return;

        try {
            setLoading(true);
            setError('');

            const data = await blogRequest(`/${blogId}/comments`);

            setComments(data.comments || []);
        } catch (err) {
            setError(err.message || 'Unable to load comments.');
        } finally {
            setLoading(false);
        }
    }, [blogId]);

    useEffect(() => {
        fetchComments();
    }, [fetchComments]);

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!text.trim()) {
            setError('Please write a comment first.');
            return;
        }

        if (!isSignedIn) {
            setError('Please log in to post a comment.');
            return;
        }

        try {
            setPosting(true);
            setError('');
            setSuccess('');

            const token = await getToken();

            const data = await blogRequest(`/${blogId}/comments`, {
                method: 'POST',
                token,
                body: JSON.stringify({
                    text: text.trim(),
                    authorName:
                        user?.fullName ||
                        user?.username ||
                        user?.firstName ||
                        'Anonymous',
                    authorImage: user?.imageUrl || '',
                }),
            });

            if (data.comment) {
                setComments((previous) => [
                    data.comment,
                    ...previous,
                ]);
            } else {
                await fetchComments();
            }

            setText('');
            setSuccess('Your comment was posted successfully.');
        } catch (err) {
            setError(err.message || 'Unable to post your comment.');
        } finally {
            setPosting(false);
        }
    };

    const handleDelete = async (commentId) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this comment?'
        );

        if (!confirmed) return;

        try {
            setDeletingId(commentId);
            setError('');
            setSuccess('');

            const token = await getToken();

            await blogRequest(`/comments/${commentId}`, {
                method: 'DELETE',
                token,
            });

            setComments((previous) =>
                previous.filter((comment) => comment._id !== commentId)
            );

            setSuccess('Comment deleted successfully.');
        } catch (err) {
            setError(err.message || 'Unable to delete comment.');
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <div className="comments">
            <h4 className="comment-heading">
                Comments ({comments.length})
            </h4>

            <form className="comment-area" onSubmit={handleSubmit}>
                <textarea
                    placeholder={
                        isSignedIn
                            ? 'Write your comment...'
                            : 'Log in to write a comment...'
                    }
                    value={text}
                    onChange={(event) => setText(event.target.value)}
                    maxLength={2000}
                    disabled={!isSignedIn || posting}
                />

                {isSignedIn ? (
                    <button type="submit" disabled={posting || !text.trim()}>
                        <div className="svg-wrapper-1">
                            <div className="svg-wrapper">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    width="24"
                                    height="24"
                                >
                                    <path
                                        fill="none"
                                        d="M0 0h24v24H0z"
                                    />
                                    <path
                                        fill="currentColor"
                                        d="M1.946 9.315c-.522-.174-.527-.455.01-.634l19.087-6.362c.529-.176.832.12.684.638l-5.454 19.086c-.15.529-.455.547-.679.045L12 14l6-8-8 6-8.054-2.685z"
                                    />
                                </svg>
                            </div>
                        </div>

                        <span>{posting ? 'Sending...' : 'Send'}</span>
                    </button>
                ) : (
                    <Link to="/loginpage" className="login-btn">
                        Log in to comment
                    </Link>
                )}
            </form>

            {error && (
                <p className="comment-error" role="alert">
                    {error}
                </p>
            )}

            {success && (
                <p className="comment-success" role="status">
                    {success}
                </p>
            )}

            {loading ? (
                <p>Loading comments...</p>
            ) : comments.length === 0 ? (
                <p className="no-comments">
                    No comments yet. Be the first to comment!
                </p>
            ) : (
                comments.map((comment) => (
                    <Comment
                        key={comment._id}
                        comment={comment}
                        currentUserId={user?.id}
                        onDelete={handleDelete}
                        deleting={deletingId === comment._id}
                    />
                ))
            )}
        </div>
    );
};

export default Comments;
