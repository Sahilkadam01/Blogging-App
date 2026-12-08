
const express = require('express');
const router = express.Router();

const {
    createBlog,
    getBlogs,
    getSingleBlog,
    getMyBlogs,
    updateBlog,
    deleteBlog,
} = require('../controllers/blogController');

const authMiddleware = require('../middleware/authMiddleware');

const {
    uploadBlogImage,
    uploadToCloudinary,
} = require('../middleware/uploadMiddleware');

// ======================================
// PUBLIC ROUTES
// ======================================

// Get all published blogs
router.get('/', getBlogs);

// ======================================
// PROTECTED ROUTES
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

// Update a blog, optionally replacing its cover image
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
// PUBLIC SINGLE BLOG ROUTE
// ======================================

router.get('/:idOrSlug', getSingleBlog);

module.exports = router;
