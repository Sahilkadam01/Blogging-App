
const Blog = require('../models/Blog');
const sanitizeHtml = require('sanitize-html');
const mongoose = require('mongoose');
const cloudinary = require('../config/cloudinary');

// Sanitize ReactQuill HTML
const cleanBlogContent = (content) => {
  return sanitizeHtml(content || '', {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat([
      'img',
      'h1',
      'h2',
      'h3',
      'u',
      's',
      'span',
    ]),
    allowedAttributes: {
      ...sanitizeHtml.defaults.allowedAttributes,
      '*': ['class', 'style'],
      img: ['src', 'alt', 'width', 'height'],
    },
    allowedSchemes: ['http', 'https'],
  });
};

// Check whether the editor contains actual text or images
const hasBlogContent = (content) => {
  const text = content
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#160;/g, ' ')
    .trim();

  const hasImage = /<img\b/i.test(content);

  return Boolean(text || hasImage);
};

// Remove an uploaded Cloudinary image if blog creation fails
const removeUploadedImage = async (req) => {
  if (!req.file?.cloudinaryPublicId) return;

  try {
    await cloudinary.uploader.destroy(req.file.cloudinaryPublicId);
  } catch (error) {
    console.error('Cloudinary Cleanup Error:', error.message);
  }
};

// CREATE BLOG
const createBlog = async (req, res) => {
  try {
    const {
      title,
      category,
      description,
      content,
      status = 'draft',
      authorName,
    } = req.body;

    if (!title?.trim() || !category || !description?.trim() || !content) {
      return res.status(400).json({
        success: false,
        message: 'Title, category, description and content are required.',
      });
    }

    if (!['Travel', 'Food', 'sketech'].includes(category)) {
      return res.status(400).json({
        success: false,
        message: 'Please select a valid blog category.',
      });
    }

    if (!['draft', 'published'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid blog status.',
      });
    }

    const safeContent = cleanBlogContent(content);

    if (!hasBlogContent(safeContent)) {
      return res.status(400).json({
        success: false,
        message: 'Blog content cannot be empty.',
      });
    }

    const blog = await Blog.create({
      title: title.trim(),
      category,
      description: description.trim(),
      content: safeContent,
      coverImage: req.file?.cloudinaryUrl || '',
      status,
      authorId: req.userId,
      authorName: authorName?.trim() || 'Anonymous',
    });

    return res.status(201).json({
      success: true,
      message: 'Blog created successfully.',
      blog,
    });

  } catch (error) {
    await removeUploadedImage(req);

    console.error('Create Blog Error:', error);

    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'A blog with this title already exists. Please try another title.',
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Failed to create blog.',
    });
  }
};

// GET ALL PUBLISHED BLOGS
const getBlogs = async (req, res) => {
  try {
    const {
      search = '',
      category = '',
      sort = 'newest',
      page = 1,
      limit = 20,
    } = req.query;

    const currentPage = Math.max(1, Number(page) || 1);
    const pageLimit = Math.min(50, Math.max(1, Number(limit) || 20));

    const filter = {
      status: 'published',
    };

    if (category) {
      filter.category = category;
    }

    if (search.trim()) {
      const escapedSearch = search.trim().replace(
        /[.*+?^${}()|[\]\\]/g,
        '\\$&'
      );

      filter.$or = [
        { title: { $regex: escapedSearch, $options: 'i' } },
        { description: { $regex: escapedSearch, $options: 'i' } },
        { category: { $regex: escapedSearch, $options: 'i' } },
      ];
    }

    const sortOptions = {
      newest: { createdAt: -1 },
      recent: { createdAt: -1 },
      oldest: { createdAt: 1 },
      trending: { views: -1, createdAt: -1 },
      'most-popular': { views: -1, createdAt: -1 },
    };

    const sortOrder = sortOptions[sort] || sortOptions.newest;

    const [blogs, totalBlogs] = await Promise.all([
      Blog.find(filter)
        .select('-content')
        .sort(sortOrder)
        .skip((currentPage - 1) * pageLimit)
        .limit(pageLimit)
        .lean(),

      Blog.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      blogs,
      pagination: {
        totalBlogs,
        currentPage,
        totalPages: Math.ceil(totalBlogs / pageLimit),
      },
    });

  } catch (error) {
    console.error('Get Blogs Error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch blogs.',
    });
  }
};

// GET SINGLE PUBLISHED BLOG BY ID OR SLUG
const getSingleBlog = async (req, res) => {
  try {
    const { idOrSlug } = req.params;

    const query = mongoose.isValidObjectId(idOrSlug)
      ? {
          $or: [
            { _id: idOrSlug },
            { slug: idOrSlug },
          ],
        }
      : { slug: idOrSlug };

    const blog = await Blog.findOne({
      ...query,
      status: 'published',
    });

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found.',
      });
    }

    await Blog.updateOne(
      { _id: blog._id },
      { $inc: { views: 1 } }
    );

    blog.views += 1;

    return res.status(200).json({
      success: true,
      blog,
    });

  } catch (error) {
    console.error('Get Single Blog Error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch blog.',
    });
  }
};

// GET LOGGED-IN USER'S BLOGS
const getMyBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({
      authorId: req.userId,
    }).sort({ updatedAt: -1 });

    return res.status(200).json({
      success: true,
      blogs,
    });

  } catch (error) {
    console.error('Get My Blogs Error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch your blogs.',
    });
  }
};

// UPDATE BLOG
const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid blog ID.',
      });
    }

    const blog = await Blog.findOne({
      _id: id,
      authorId: req.userId,
    });

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found or you do not have permission.',
      });
    }

    const oldCoverImage = blog.coverImage;

    const allowedFields = [
      'title',
      'category',
      'description',
      'status',
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        blog[field] = req.body[field];
      }
    });

    if (req.file?.cloudinaryUrl) {
      blog.coverImage = req.file.cloudinaryUrl;
    }

    if (req.body.content !== undefined) {
      const safeContent = cleanBlogContent(req.body.content);

      if (!hasBlogContent(safeContent)) {
        return res.status(400).json({
          success: false,
          message: 'Blog content cannot be empty.',
        });
      }

      blog.content = safeContent;
    }

    if (!['Travel', 'Food', 'sketech'].includes(blog.category)) {
      return res.status(400).json({
        success: false,
        message: 'Please select a valid blog category.',
      });
    }

    if (!['draft', 'published'].includes(blog.status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid blog status.',
      });
    }

    await blog.save();

    // Remove the previous Cloudinary image after successful update.
    // Only remove images belonging to the LasPiran blog-covers folder.
    if (
      req.file?.cloudinaryPublicId &&
      oldCoverImage &&
      oldCoverImage !== blog.coverImage
    ) {
      // The old public ID is not stored in the current Blog schema,
      // so the old Cloudinary image is left untouched.
    }

    return res.status(200).json({
      success: true,
      message: 'Blog updated successfully.',
      blog,
    });

  } catch (error) {
    await removeUploadedImage(req);

    console.error('Update Blog Error:', error);

    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Failed to update blog.',
    });
  }
};

// DELETE BLOG
const deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid blog ID.',
      });
    }

    const blog = await Blog.findOneAndDelete({
      _id: id,
      authorId: req.userId,
    });

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found or you do not have permission.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Blog deleted successfully.',
    });

  } catch (error) {
    console.error('Delete Blog Error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to delete blog.',
    });
  }
};

module.exports = {
  createBlog,
  getBlogs,
  getSingleBlog,
  getMyBlogs,
  updateBlog,
  deleteBlog,
};