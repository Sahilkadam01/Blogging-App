
const express = require('express');
const router = express.Router();

// Blog controller
const {
    createBlog,
    getBlogs,
    getSingleBlog,
    getMyBlogs,
    updateBlog,
    deleteBlog,
} = require('../controllers/blogController');

// Comment controller
const {
    getComments,
    createComment,
    deleteComment,
} = require('../controllers/commentController');

// Authentication middleware
const authMiddleware = require('../middleware/authMiddleware');

// Image upload middleware
const {
    uploadBlogImage,
    uploadToCloudinary,
} = require('../middleware/uploadMiddleware');


// ======================================
// PUBLIC BLOG ROUTES
// ======================================

// Get all published blogs
router.get('/', getBlogs);

// Get comments for a published blog
router.get('/:blogId/comments', getComments);


// ======================================
// PROTECTED BLOG ROUTES
// ======================================

// Get logged-in user's blogs
router.get('/my-blogs', authMiddleware, getMyBlogs);

// Create a blog with an optional cover image
router.post(
    '/',
    authMiddleware,
    uploadBlogImage,
    uploadToCloudinary,
    createBlog
);

// Update a blog
router.put(
    '/:id',
    authMiddleware,
    uploadBlogImage,
    uploadToCloudinary,
    updateBlog
);

// Delete a blog
router.delete('/:id', authMiddleware, deleteBlog);


// ======================================
// COMMENT ROUTES
// ======================================

// Add a comment
router.post(
    '/:blogId/comments',
    authMiddleware,
    createComment
);

// Delete own comment
router.delete(
    '/comments/:commentId',
    authMiddleware,
    deleteComment
);


// ======================================
// PUBLIC SINGLE BLOG ROUTE
// ======================================

// Get a single blog by ID or slug
router.get('/:idOrSlug', getSingleBlog);


module.exports = router;
