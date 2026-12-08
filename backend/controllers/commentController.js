
const mongoose = require('mongoose');
const Comment = require('../models/Comment');
const Blog = require('../models/Blog');

// Get all comments for a blog
const getComments = async (req, res) => {
    try {
        const { blogId } = req.params;

        if (!mongoose.isValidObjectId(blogId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid blog ID.',
            });
        }

        const blog = await Blog.findOne({
            _id: blogId,
            status: 'published',
        });

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: 'Published blog not found.',
            });
        }

        const comments = await Comment.find({ blogId })
            .sort({ createdAt: -1 })
            .lean();

        return res.status(200).json({
            success: true,
            comments,
        });
    } catch (error) {
        console.error('Get comments error:', error);

        return res.status(500).json({
            success: false,
            message: 'Unable to load comments.',
        });
    }
};

// Create a comment
const createComment = async (req, res) => {
    try {
        const { blogId } = req.params;
        const { text, authorName, authorImage } = req.body;

        if (!mongoose.isValidObjectId(blogId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid blog ID.',
            });
        }

        if (!text || !text.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Please write a comment.',
            });
        }

        if (text.trim().length > 2000) {
            return res.status(400).json({
                success: false,
                message: 'Comment cannot exceed 2000 characters.',
            });
        }

        const blog = await Blog.findOne({
            _id: blogId,
            status: 'published',
        });

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: 'Published blog not found.',
            });
        }

        const comment = await Comment.create({
            blogId,
            authorId: req.userId,
            authorName: authorName?.trim() || 'Anonymous',
            authorImage: authorImage || '',
            text: text.trim(),
        });

        return res.status(201).json({
            success: true,
            message: 'Comment posted successfully.',
            comment,
        });
    } catch (error) {
        console.error('Create comment error:', error);

        return res.status(500).json({
            success: false,
            message: 'Unable to post comment.',
        });
    }
};

// Delete only the logged-in user's own comment
const deleteComment = async (req, res) => {
    try {
        const { commentId } = req.params;

        if (!mongoose.isValidObjectId(commentId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid comment ID.',
            });
        }

        const comment = await Comment.findOneAndDelete({
            _id: commentId,
            authorId: req.userId,
        });

        if (!comment) {
            return res.status(404).json({
                success: false,
                message: 'Comment not found or you cannot delete this comment.',
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Comment deleted successfully.',
        });
    } catch (error) {
        console.error('Delete comment error:', error);

        return res.status(500).json({
            success: false,
            message: 'Unable to delete comment.',
        });
    }
};

module.exports = {
    getComments,
    createComment,
    deleteComment,
};
