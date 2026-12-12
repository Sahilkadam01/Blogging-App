
const express = require('express');
const router = express.Router();

// Middleware
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

// Blog controller
const {
    createBlog,
    getBlogs,
    getSingleBlog,
    getMyBlogs,
    updateBlog,
    deleteBlog,
    getAdminBlogs,
    getAdminBlog,
} = require('../controllers/blogController');

// Comment controller
const {
    getComments,
    createComment,
    deleteComment,
} = require('../controllers/commentController');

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

// Get comments for a blog
router.get('/:blogId/comments', getComments);

// Get one published blog by ID or slug
router.get('/:idOrSlug', getSingleBlog);


// ======================================
// AUTHOR ROUTES
// ======================================

// Get logged-in author's own blogs
// Includes published blogs and drafts
router.get(
    '/my-blogs',
    authMiddleware,
    getMyBlogs
);

// Create a new blog
router.post(
    '/',
    authMiddleware,
    uploadBlogImage,
    uploadToCloudinary,
    createBlog
);

// Update author's own blog only
router.put(
    '/:id',
    authMiddleware,
    uploadBlogImage,
    uploadToCloudinary,
    updateBlog
);


// ======================================
// ADMIN ROUTES
// ======================================

// Get all blogs, including drafts
router.get(
    '/admin/blogs',
    authMiddleware,
    adminMiddleware,
    getAdminBlogs
);

// Get any blog by ID
router.get(
    '/admin/blogs/:id',
    authMiddleware,
    adminMiddleware,
    getAdminBlog
);

// Admin creates a blog
router.post(
    '/admin/blogs',
    authMiddleware,
    adminMiddleware,
    uploadBlogImage,
    uploadToCloudinary,
    createBlog
);

// Admin edits any author's blog
router.put(
    '/admin/blogs/:id',
    authMiddleware,
    adminMiddleware,
    uploadBlogImage,
    uploadToCloudinary,
    updateBlog
);

// Only admin can delete blogs
router.delete(
    '/admin/blogs/:id',
    authMiddleware,
    adminMiddleware,
    deleteBlog
);


// ======================================
// COMMENT ROUTES
// ======================================

// Create comment
router.post(
    '/:blogId/comments',
    authMiddleware,
    createComment
);

// Delete comment
router.delete(
    '/comments/:commentId',
    authMiddleware,
    deleteComment
);


module.exports = router;
