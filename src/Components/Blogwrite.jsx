
import React, { useEffect, useRef, useState } from 'react';
import ReactQuill from 'react-quill-new';
import { useAuth } from '@clerk/react';
import 'react-quill-new/dist/quill.snow.css';
import './Blogwrite.css';

const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000'
).replace(/\/$/, '');

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const Blogwrite = () => {
  const { getToken, isSignedIn } = useAuth();
  const imageInputRef = useRef(null);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Travel');
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');

  const [coverImage, setCoverImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [loading, setLoading] = useState(false);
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

    if (imageInputRef.current) {
      imageInputRef.current.value = '';
    }
  };

  const resetForm = () => {
    setTitle('');
    setCategory('Travel');
    setDescription('');
    setContent('');
    setCoverImage(null);

    if (imageInputRef.current) {
      imageInputRef.current.value = '';
    }
  };

 
const handleSaveBlog = async (status) => {
  if (!isSignedIn) {
    showMessage('Please login before writing a blog.', 'error');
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
    console.log('Frontend validation:', {
      title: cleanTitle,
      category,
      description: cleanDescription,
      contentLength: cleanContent.length,
      contentText,
    });
    return;
  }

  try {
    setLoading(true);
    showMessage('');

    const token = await getToken();
    console.log('Clerk token available:', Boolean(token));
console.log('Clerk signed in:', isSignedIn);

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

    // Debug the exact values being sent.
    console.log('Blog FormData being submitted:');

    for (const [key, value] of formData.entries()) {
      console.log(
        key,
        value instanceof File
          ? {
              name: value.name,
              type: value.type,
              size: value.size,
            }
          : value
      );
    }

    const response = await fetch(`${API_URL}/api/blogs`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const responseText = await response.text();

    let data;

    try {
      data = JSON.parse(responseText);
    } catch {
      console.error('Non-JSON server response:', responseText);
      throw new Error('Backend returned an invalid response.');
    }

    console.log('Backend response:', response.status, data);

    if (!response.ok) {
      throw new Error(
        data.message || `Request failed with status ${response.status}.`
      );
    }

    showMessage(
      status === 'published'
        ? 'Blog published successfully!'
        : 'Blog saved as draft successfully!',
      'success'
    );

    resetForm();

  } catch (error) {
    console.error('Blog save error:', error);
    showMessage(error.message || 'Something went wrong.', 'error');
  } finally {
    setLoading(false);
  }
};


  return (
    <main className="mainContainor">
      <div className="blog-wrapper">

        <h4 className="blog-heading">Create New Post</h4>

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
              {coverImage ? 'Change Cover Image' : 'Add a cover image'}
            </button>

            {imagePreview && (
              <div className="blog-cover-preview">
                <img
                  src={imagePreview}
                  alt="Selected blog cover"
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
            />
          </form>
        </div>

        <div className="section2 blog-listing cont">
          <label htmlFor="blog-category">
            Choose Category :
          </label>

          <select
            name="blog-category-list"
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
              color: messageType === 'error'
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

export default Blogwrite;