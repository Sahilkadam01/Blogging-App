
import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '@clerk/react';
import ReactQuill from 'react-quill-new';

import 'react-quill-new/dist/quill.snow.css';
import './Admin.css';

const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000'
).replace(/\/$/, '');

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const AdminBlogEditor = () => {
  const { getToken, isSignedIn } = useAuth();
  const { id } = useParams();
  const navigate = useNavigate();
  const imageInputRef = useRef(null);

  const isEditing = Boolean(id);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Travel');
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');

  const [coverImage, setCoverImage] = useState(null);
  const [existingImage, setExistingImage] = useState('');
  const [imagePreview, setImagePreview] = useState('');

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditing);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('info');

  useEffect(() => {
    if (!coverImage) {
      setImagePreview('');
      return;
    }

    const previewUrl = URL.createObjectURL(coverImage);
    setImagePreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [coverImage]);

  useEffect(() => {
    if (!isEditing) return;

    let cancelled = false;

    const loadBlog = async () => {
      try {
        setFetching(true);

        const token = await getToken();

        if (!token) {
          throw new Error('Please login to access the admin editor.');
        }

        const response = await fetch(
          `${API_URL}/api/blogs/admin/blogs/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load blog.');
        }

        const blog = data.blog;

        if (!blog) {
          throw new Error('Blog not found.');
        }

        if (cancelled) return;

        setTitle(blog.title || '');
        setCategory(blog.category || 'Travel');
        setDescription(blog.description || '');
        setContent(blog.content || '');
        setExistingImage(blog.coverImage || '');
      } catch (error) {
        if (!cancelled) {
          setMessage(error.message || 'Unable to load blog.');
          setMessageType('error');
        }
      } finally {
        if (!cancelled) setFetching(false);
      }
    };

    if (isSignedIn) {
      loadBlog();
    } else if (isSignedIn === false) {
      setFetching(false);
      setMessage('Please login to access the admin editor.');
      setMessageType('error');
    }

    return () => {
      cancelled = true;
    };
  }, [id, isEditing, getToken, isSignedIn]);

  const showMessage = (text, type = 'info') => {
    setMessage(text);
    setMessageType(type);
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showMessage('Please select a valid image file.', 'error');
      event.target.value = '';
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      showMessage('Image size must be less than 5 MB.', 'error');
      event.target.value = '';
      return;
    }

    setCoverImage(file);
    showMessage('Cover image selected successfully.', 'success');
  };

  const handleRemoveImage = () => {
    setCoverImage(null);
    setExistingImage('');

    if (imageInputRef.current) {
      imageInputRef.current.value = '';
    }
  };

  const handleSaveBlog = async (status) => {
    if (!isSignedIn) {
      showMessage('Please login before managing blogs.', 'error');
      return;
    }

    const cleanTitle = title.trim();
    const cleanDescription = description.trim();
    const cleanContent = content.trim();

    const contentText = cleanContent
      .replace(/<[^>]*>/g, ' ')
      .replace(/&nbsp;|&#160;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .trim();

    if (!cleanTitle || !category || !cleanDescription || !contentText) {
      showMessage('Please fill in all required fields.', 'error');
      return;
    }

    try {
      setLoading(true);
      showMessage('');

      const token = await getToken();

      if (!token) {
        throw new Error('Unable to verify your login. Please login again.');
      }

      const formData = new FormData();

      formData.append('title', cleanTitle);
      formData.append('category', category);
      formData.append('description', cleanDescription);
      formData.append('content', cleanContent);
      formData.append('status', status);

      if (coverImage) {
        formData.append('coverImage', coverImage);
      }

      const endpoint = isEditing
        ? `${API_URL}/api/blogs/admin/blogs/${id}`
        : `${API_URL}/api/blogs/admin/blogs`;

      const response = await fetch(endpoint, {
        method: isEditing ? 'PUT' : 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to save blog.');
      }

      showMessage(
        status === 'published'
          ? 'Blog published successfully!'
          : 'Blog saved as draft successfully!',
        'success'
      );

      setTimeout(() => {
        navigate('/admin');
      }, 800);
    } catch (error) {
      console.error('Admin blog save error:', error);
      showMessage(error.message || 'Something went wrong.', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="container py-5 text-center">
        Loading blog editor...
      </div>
    );
  }

  return (
    <main className="mainContainor">
      <div className="blog-wrapper">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
          <h4 className="blog-heading mb-0">
            {isEditing ? 'Edit Blog' : 'Create New Post'}
          </h4>

          <button
            type="button"
            className="btn btn-outline-dark"
            onClick={() => navigate('/admin')}
            disabled={loading}
          >
            Back to Dashboard
          </button>
        </div>

        <div className="section1 add-image cont">
          <form onSubmit={(e) => e.preventDefault()}>
            <input
              ref={imageInputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={handleImageChange}
            />

            <button
              type="button"
              className="cover-image-btn"
              onClick={() => imageInputRef.current?.click()}
              disabled={loading}
            >
              {coverImage || existingImage
                ? 'Change Cover Image'
                : 'Add a cover image'}
            </button>

            {(imagePreview || existingImage) && (
              <div className="blog-cover-preview">
                <img
                  src={imagePreview || existingImage}
                  alt="Blog cover"
                  style={{
                    display: 'block',
                    maxWidth: '100%',
                    maxHeight: '280px',
                    objectFit: 'cover',
                    borderRadius: '12px',
                    marginBottom: '12px',
                  }}
                />

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleRemoveImage}
                  disabled={loading}
                >
                  Remove Image
                </button>
              </div>
            )}

            <input
              type="text"
              placeholder="My Journey...."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={200}
              required
              disabled={loading}
            />
          </form>
        </div>

        <div className="section2 blog-listing cont">
          <label htmlFor="blog-category">Choose Category :</label>

          <select
            id="blog-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            disabled={loading}
            required
          >
            <option value="Travel">Travel</option>
            <option value="Food">Food</option>
            <option value="sketech">sketech</option>
          </select>
        </div>

        <div className="section3 blog-text-area cont">
          <textarea
            name="description"
            placeholder="Add Short Description Here"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={500}
            required
            disabled={loading}
          />
        </div>

        <div className="section4 blog-description cont">
          <ReactQuill
            theme="snow"
            value={content}
            onChange={setContent}
            placeholder="Start writing your blog..."
            readOnly={loading}
          />
        </div>

        {message && (
          <p
            role="status"
            style={{
              color:
                messageType === 'error'
                  ? '#ff6b6b'
                  : messageType === 'success'
                    ? '#52c41a'
                    : '#40a9ff',
            }}
          >
            {message}
          </p>
        )}

        <div className="blog-actions">
          <button
            type="button"
            className="btn btn-secondary"
            disabled={loading}
            onClick={() => handleSaveBlog('draft')}
          >
            {loading ? 'Saving...' : 'Save Draft'}
          </button>

          <button
            type="button"
            className="btn btn-primary"
            disabled={loading}
            onClick={() => handleSaveBlog('published')}
          >
            {loading ? 'Publishing...' : 'Publish Blog'}
          </button>
        </div>
      </div>
    </main>
  );
};

export default AdminBlogEditor;
