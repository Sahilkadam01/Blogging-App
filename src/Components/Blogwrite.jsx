
// import React, { useEffect, useRef, useState } from 'react';
// import ReactQuill from 'react-quill-new';
// import { useAuth } from '@clerk/react';
// import { useNavigate, useParams } from 'react-router-dom';

// import 'react-quill-new/dist/quill.snow.css';
// import './Blogwrite.css';

// const API_URL = (
//   import.meta.env.VITE_API_URL || 'http://localhost:5000'
// ).replace(/\/$/, '');

// const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

// const Blogwrite = () => {
//   const { getToken, isSignedIn, isLoaded } = useAuth();
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const imageInputRef = useRef(null);

//   const isEditMode = Boolean(id);

//   const [title, setTitle] = useState('');
//   const [category, setCategory] = useState('Travel');
//   const [description, setDescription] = useState('');
//   const [content, setContent] = useState('');

//   const [coverImage, setCoverImage] = useState(null);
//   const [existingCoverImage, setExistingCoverImage] = useState('');
//   const [imagePreview, setImagePreview] = useState('');

//   const [loading, setLoading] = useState(false);
//   const [loadingBlog, setLoadingBlog] = useState(false);

//   const [message, setMessage] = useState('');
//   const [messageType, setMessageType] = useState('info');

//   // Load the author's existing blog when editing.
//   useEffect(() => {
//     const loadBlog = async () => {
//       if (!isLoaded) return;

//       if (!isSignedIn) {
//         showMessage('Please login before writing a blog.', 'error');
//         return;
//       }

//       if (!isEditMode) return;

//       try {
//         setLoadingBlog(true);
//         setMessage('');

//         const token = await getToken();

//         const response = await fetch(`${API_URL}/api/blogs/my-blogs`, {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         const data = await response.json();

//         if (!response.ok) {
//           throw new Error(data.message || 'Unable to load your blogs.');
//         }

//         const blog = data.blogs?.find((item) => item._id === id);

//         if (!blog) {
//           throw new Error(
//             'Blog not found in your account. You can only edit your own blogs.'
//           );
//         }

//         setTitle(blog.title || '');
//         setCategory(blog.category || 'Travel');
//         setDescription(blog.description || '');
//         setContent(blog.content || '');

//         setExistingCoverImage(blog.coverImage || '');
//         setImagePreview(blog.coverImage || '');
//       } catch (error) {
//         console.error('Load blog error:', error);
//         showMessage(error.message || 'Failed to load blog.', 'error');
//       } finally {
//         setLoadingBlog(false);
//       }
//     };

//     loadBlog();
//   }, [isLoaded, isSignedIn, isEditMode, id, getToken]);

//   // Preview a newly selected image.
//   useEffect(() => {
//     if (!coverImage) return;

//     const previewUrl = URL.createObjectURL(coverImage);
//     setImagePreview(previewUrl);

//     return () => URL.revokeObjectURL(previewUrl);
//   }, [coverImage]);

//   const showMessage = (text, type = 'info') => {
//     setMessage(text);
//     setMessageType(type);
//   };

//   const handleImageChange = (event) => {
//     const file = event.target.files?.[0];

//     if (!file) return;

//     if (!file.type.startsWith('image/')) {
//       showMessage('Please select a valid image file.', 'error');
//       event.target.value = '';
//       return;
//     }

//     if (file.size > MAX_IMAGE_SIZE) {
//       showMessage('Image size must be less than 5 MB.', 'error');
//       event.target.value = '';
//       return;
//     }

//     setCoverImage(file);
//     showMessage('Cover image selected successfully.', 'success');
//   };

//   const handleRemoveImage = () => {
//     setCoverImage(null);
//     setExistingCoverImage('');
//     setImagePreview('');

//     if (imageInputRef.current) {
//       imageInputRef.current.value = '';
//     }
//   };

//   const resetForm = () => {
//     setTitle('');
//     setCategory('Travel');
//     setDescription('');
//     setContent('');
//     setCoverImage(null);
//     setExistingCoverImage('');
//     setImagePreview('');

//     if (imageInputRef.current) {
//       imageInputRef.current.value = '';
//     }
//   };

//   const handleSaveBlog = async (status) => {
//     if (!isSignedIn) {
//       showMessage('Please login before writing a blog.', 'error');
//       return;
//     }

//     const cleanTitle = title.trim();
//     const cleanDescription = description.trim();
//     const cleanContent = content.trim();

//     const contentText = cleanContent
//       .replace(/<[^>]*>/g, ' ')
//       .replace(/&nbsp;|&#160;/gi, ' ')
//       .replace(/&amp;/gi, '&')
//       .trim();

//     if (!cleanTitle || !category || !cleanDescription || !contentText) {
//       showMessage('Please fill in all required fields.', 'error');
//       return;
//     }

//     try {
//       setLoading(true);
//       showMessage('');

//       const token = await getToken();

//       if (!token) {
//         throw new Error('Unable to verify your login. Please login again.');
//       }

//       const formData = new FormData();

//       formData.append('title', cleanTitle);
//       formData.append('category', category);
//       formData.append('description', cleanDescription);
//       formData.append('content', cleanContent);
//       formData.append('status', status);

//       if (coverImage) {
//         formData.append('coverImage', coverImage);
//       }

//       const url = isEditMode
//         ? `${API_URL}/api/blogs/${id}`
//         : `${API_URL}/api/blogs`;

//       const response = await fetch(url, {
//         method: isEditMode ? 'PUT' : 'POST',
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//         body: formData,
//       });

//       const responseText = await response.text();

//       let data;

//       try {
//         data = JSON.parse(responseText);
//       } catch {
//         console.error('Non-JSON server response:', responseText);
//         throw new Error('Backend returned an invalid response.');
//       }

//       if (!response.ok) {
//         throw new Error(
//           data.message || `Request failed with status ${response.status}.`
//         );
//       }

//       showMessage(
//         isEditMode
//           ? status === 'published'
//             ? 'Blog updated and published successfully!'
//             : 'Blog updated and saved as draft successfully!'
//           : status === 'published'
//             ? 'Blog published successfully!'
//             : 'Blog saved as draft successfully!',
//         'success'
//       );

//       if (isEditMode) {
//         if (coverImage) {
//           setExistingCoverImage(data.blog?.coverImage || imagePreview);
//         }

//         setCoverImage(null);
//       } else {
//         resetForm();
//       }
//     } catch (error) {
//       console.error('Blog save error:', error);
//       showMessage(error.message || 'Something went wrong.', 'error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loadingBlog) {
//     return (
//       <main className="mainContainor">
//         <div className="blog-wrapper">
//           <h4 className="blog-heading">Loading Blog...</h4>
//         </div>
//       </main>
//     );
//   }

//   return (
//     <main className="mainContainor">
//       <div className="blog-wrapper">

//         <h4 className="blog-heading">
//           {isEditMode ? 'Edit Your Post' : 'Create New Post'}
//         </h4>

//         <div className="section1 add-image cont">
//           <form onSubmit={(e) => e.preventDefault()}>

//             <input
//               ref={imageInputRef}
//               type="file"
//               accept="image/*"
//               hidden
//               onChange={handleImageChange}
//             />

//             <button
//               type="button"
//               className="cover-image-btn"
//               onClick={() => imageInputRef.current?.click()}
//               disabled={loading}
//             >
//               {imagePreview ? 'Change Cover Image' : 'Add a cover image'}
//             </button>

//             {imagePreview && (
//               <div className="blog-cover-preview">
//                 <img
//                   src={imagePreview}
//                   alt="Blog cover"
//                   style={{
//                     display: 'block',
//                     maxWidth: '100%',
//                     maxHeight: '280px',
//                     objectFit: 'cover',
//                     borderRadius: '12px',
//                     marginBottom: '12px',
//                   }}
//                 />

//                 <button
//                   type="button"
//                   className="btn btn-secondary"
//                   onClick={handleRemoveImage}
//                   disabled={loading}
//                 >
//                   Remove Image
//                 </button>
//               </div>
//             )}

//             <input
//               type="text"
//               placeholder="My Journey...."
//               value={title}
//               onChange={(e) => setTitle(e.target.value)}
//               maxLength={200}
//               required
//             />
//           </form>
//         </div>

//         <div className="section2 blog-listing cont">
//           <label htmlFor="blog-category">
//             Choose Category :
//           </label>

//           <select
//             name="blog-category-list"
//             id="blog-category"
//             value={category}
//             onChange={(e) => setCategory(e.target.value)}
//             disabled={loading}
//             required
//           >
//             <option value="Travel">Travel</option>
//             <option value="Food">Food</option>
//             <option value="sketech">sketech</option>
//           </select>
//         </div>

//         <div className="section3 blog-text-area cont">
//           <textarea
//             name="description"
//             placeholder="Add Short Description Here"
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//             maxLength={500}
//             required
//           />
//         </div>

//         <div className="section4 blog-description cont">
//           <ReactQuill
//             theme="snow"
//             value={content}
//             onChange={setContent}
//             placeholder="Start writing your blog..."
//             readOnly={loading}
//           />
//         </div>

//         {message && (
//           <p
//             role="status"
//             style={{
//               color:
//                 messageType === 'error'
//                   ? '#ff6b6b'
//                   : messageType === 'success'
//                     ? '#52c41a'
//                     : '#40a9ff',
//             }}
//           >
//             {message}
//           </p>
//         )}

//         <div className="blog-actions">
//           <button
//             type="button"
//             className="btn btn-secondary"
//             disabled={loading || loadingBlog}
//             onClick={() => handleSaveBlog('draft')}
//           >
//             {loading ? 'Saving...' : 'Save Draft'}
//           </button>

//           <button
//             type="button"
//             className="btn btn-primary"
//             disabled={loading || loadingBlog}
//             onClick={() => handleSaveBlog('published')}
//           >
//             {loading ? 'Publishing...' : 'Publish Blog'}
//           </button>

//           {isEditMode && (
//             <button
//               type="button"
//               className="btn btn-outline-secondary"
//               disabled={loading}
//               onClick={() => navigate('/postlisting')}
//             >
//               Cancel
//             </button>
//           )}
//         </div>

//       </div>
//     </main>
//   );
// };

// export default Blogwrite;



import React, { useEffect, useRef, useState } from 'react';
import ReactQuill from 'react-quill-new';
import { useAuth, useUser } from '@clerk/react';

import { useNavigate, useParams } from 'react-router-dom';

import 'react-quill-new/dist/quill.snow.css';
import './Blogwrite.css';

const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000'
).replace(/\/$/, '');

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const Blogwrite = () => {
  const { getToken, isSignedIn, isLoaded } = useAuth();
  const { user, isLoaded: isUserLoaded } = useUser();

  const { id } = useParams();
  const navigate = useNavigate();

  const imageInputRef = useRef(null);

  const isEditMode = Boolean(id);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Travel');
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');

  const [coverImage, setCoverImage] = useState(null);
  const [existingCoverImage, setExistingCoverImage] = useState('');
  const [imagePreview, setImagePreview] = useState('');

  const [loading, setLoading] = useState(false);
  const [loadingBlog, setLoadingBlog] = useState(false);

  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('info');

  // Get author details directly from Clerk.
  const authorName =
    user?.fullName ||
    user?.username ||
    [user?.firstName, user?.lastName].filter(Boolean).join(' ') ||
    'Author';

  const authorImage = user?.imageUrl || '';

  const showMessage = (text, type = 'info') => {
    setMessage(text);
    setMessageType(type);
  };

  // Load the author's existing blog when editing.
  useEffect(() => {
    const loadBlog = async () => {
      if (!isLoaded || !isUserLoaded) return;

      if (!isSignedIn) {
        showMessage('Please login before writing a blog.', 'error');
        return;
      }

      if (!isEditMode) return;

      try {
        setLoadingBlog(true);
        setMessage('');

        const token = await getToken();

        if (!token) {
          throw new Error('Unable to verify your login.');
        }

        const response = await fetch(`${API_URL}/api/blogs/my-blogs`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load your blogs.');
        }

        const blog = data.blogs?.find((item) => item._id === id);

        if (!blog) {
          throw new Error(
            'Blog not found in your account. You can only edit your own blogs.'
          );
        }

        setTitle(blog.title || '');
        setCategory(blog.category || 'Travel');
        setDescription(blog.description || '');
        setContent(blog.content || '');

        setExistingCoverImage(blog.coverImage || '');
        setImagePreview(blog.coverImage || '');

      } catch (error) {
        console.error('Load blog error:', error);
        showMessage(error.message || 'Failed to load blog.', 'error');
      } finally {
        setLoadingBlog(false);
      }
    };

    loadBlog();
  }, [isLoaded, isUserLoaded, isSignedIn, isEditMode, id, getToken]);

  // Preview a newly selected image.
  useEffect(() => {
    if (!coverImage) return;

    const previewUrl = URL.createObjectURL(coverImage);

    setImagePreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [coverImage]);

  // Handle image selection.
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

  // Remove selected cover image.
  const handleRemoveImage = () => {
    setCoverImage(null);
    setExistingCoverImage('');
    setImagePreview('');

    if (imageInputRef.current) {
      imageInputRef.current.value = '';
    }
  };

  // Reset form after creating a blog.
  const resetForm = () => {
    setTitle('');
    setCategory('Travel');
    setDescription('');
    setContent('');

    setCoverImage(null);
    setExistingCoverImage('');
    setImagePreview('');

    if (imageInputRef.current) {
      imageInputRef.current.value = '';
    }
  };

  // Save or publish blog.
  const handleSaveBlog = async (status) => {
    if (!isSignedIn || !user) {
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

      // Save Clerk author information with the blog.
      formData.append('authorName', authorName);
      formData.append('authorImage', authorImage);

      // Never trust a client-submitted authorId.
      // The backend must use req.userId from verified Clerk authentication.

      if (coverImage) {
        formData.append('coverImage', coverImage);
      }

      const url = isEditMode
        ? `${API_URL}/api/blogs/${id}`
        : `${API_URL}/api/blogs`;

      const response = await fetch(url, {
        method: isEditMode ? 'PUT' : 'POST',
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

      if (!response.ok) {
        throw new Error(
          data.message || `Request failed with status ${response.status}.`
        );
      }

      showMessage(
        isEditMode
          ? status === 'published'
            ? 'Blog updated and published successfully!'
            : 'Blog updated and saved as draft successfully!'
          : status === 'published'
            ? 'Blog published successfully!'
            : 'Blog saved as draft successfully!',
        'success'
      );

      if (isEditMode) {
        if (coverImage) {
          setExistingCoverImage(
            data.blog?.coverImage || imagePreview
          );
        }

        setCoverImage(null);

      } else {
        resetForm();
      }

    } catch (error) {
      console.error('Blog save error:', error);
      showMessage(error.message || 'Something went wrong.', 'error');

    } finally {
      setLoading(false);
    }
  };

  if (!isLoaded || !isUserLoaded || loadingBlog) {
    return (
      <main className="mainContainor">
        <div className="blog-wrapper">
          <h4 className="blog-heading">Loading Blog...</h4>
        </div>
      </main>
    );
  }

  if (!isSignedIn) {
    return (
      <main className="mainContainor">
        <div className="blog-wrapper">
          <h4 className="blog-heading">
            Please login before writing a blog.
          </h4>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/loginpage')}
          >
            Login
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="mainContainor">
      <div className="blog-wrapper">

        <h4 className="blog-heading">
          {isEditMode ? 'Edit Your Post' : 'Create New Post'}
        </h4>

        {/* Cover Image */}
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
              {imagePreview ? 'Change Cover Image' : 'Add a cover image'}
            </button>

            {imagePreview && (
              <div className="blog-cover-preview">
                <img
                  src={imagePreview}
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
            />

          </form>
        </div>

        {/* Category */}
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
            <option value="sketech">Sketech</option>
            <option value="technology">Technology</option>
            <option value="development">Development</option>
            <option value="design">Design</option>
          </select>
        </div>

        {/* Description */}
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

        {/* Blog Content */}
        <div className="section4 blog-description cont">
          <ReactQuill
            theme="snow"
            value={content}
            onChange={setContent}
            placeholder="Start writing your blog..."
            readOnly={loading}
          />
        </div>

        {/* Author Information Preview */}
        <div className="blog-author-preview">
          <img
            src={authorImage || './images/1.jpg'}
            alt={authorName}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = './images/1.jpg';
            }}
            style={{
              width: '45px',
              height: '45px',
              borderRadius: '50%',
              objectFit: 'cover',
              marginRight: '12px',
            }}
          />

          <div>
            <span>Publishing as</span>
            <h5>{authorName}</h5>
          </div>
        </div>

        {/* Messages */}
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

        {/* Actions */}
        <div className="blog-actions">

          <button
            type="button"
            className="btn btn-secondary"
            disabled={loading || loadingBlog}
            onClick={() => handleSaveBlog('draft')}
          >
            {loading ? 'Saving...' : 'Save Draft'}
          </button>

          <button
            type="button"
            className="btn btn-primary"
            disabled={loading || loadingBlog}
            onClick={() => handleSaveBlog('published')}
          >
            {loading ? 'Publishing...' : 'Publish Blog'}
          </button>

          {isEditMode && (
            <button
              type="button"
              className="btn btn-outline-secondary"
              disabled={loading}
              onClick={() => navigate('/postlisting')}
            >
              Cancel
            </button>
          )}

        </div>

      </div>
    </main>
  );
};

export default Blogwrite;
