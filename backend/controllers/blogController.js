
const Blog = require('../models/Blog');
const sanitizeHtml = require('sanitize-html');
const mongoose = require('mongoose');
const cloudinary = require('../config/cloudinary');
const { createClerkClient } = require('@clerk/backend');

// ======================================
// CLERK CLIENT
// ======================================

const clerkClient = createClerkClient({
  secretKey: process.env.CLERK_SECRET_KEY,
});

// ======================================
// HELPER FUNCTIONS
// ======================================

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

// Check whether content contains text or images
const hasBlogContent = (content) => {
  const text = content
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;|&#160;/gi, ' ')
    .trim();

  return Boolean(text || /<img\b/i.test(content));
};

// Remove newly uploaded image if a request fails
const removeUploadedImage = async (req) => {
  if (!req.file?.cloudinaryPublicId) return;

  try {
    await cloudinary.uploader.destroy(req.file.cloudinaryPublicId);
  } catch (error) {
    console.error('Cloudinary Cleanup Error:', error.message);
  }
};

// ======================================
// CREATE BLOG
// ======================================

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

    if (!['Travel', 'Food', 'Sketech', 'Development', 'Technology', 'Design'].includes(category)) {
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

// ======================================
// GET ALL PUBLISHED BLOGS
// ======================================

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

    const filter = { status: 'published' };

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

    const [blogs, totalBlogs] = await Promise.all([
      Blog.find(filter)
        .select('-content')
        .sort(sortOptions[sort] || sortOptions.newest)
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

// ======================================
// GET SINGLE PUBLISHED BLOG BY ID OR SLUG
// ALSO FETCH AUTHOR DETAILS FROM CLERK
// ======================================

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
      : {
          slug: idOrSlug,
        };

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

    // Increment views
    await Blog.updateOne(
      { _id: blog._id },
      { $inc: { views: 1 } }
    );

    blog.views += 1;

    // Default author details from MongoDB
    let authorName = blog.authorName || 'Author';
    let authorImage = blog.authorImage || '';

    // Fetch the original author using the saved Clerk User ID
    if (blog.authorId) {
      try {
        const author = await clerkClient.users.getUser(
          blog.authorId
        );

        const fullName = [
          author.firstName,
          author.lastName,
        ]
          .filter(Boolean)
          .join(' ');

        const primaryEmail = author.emailAddresses?.find(
          (email) =>
            email.id === author.primaryEmailAddressId
        )?.emailAddress;

        authorName =
          fullName ||
          author.username ||
          primaryEmail?.split('@')[0] ||
          authorName;

        authorImage = author.imageUrl || authorImage;

      } catch (clerkError) {
        console.error(
          'Clerk author lookup failed:',
          blog.authorId,
          clerkError.message
        );
      }
    } else {
      console.warn(
        'Blog does not have a Clerk authorId:',
        blog._id
      );
    }

    // Return blog with author information
    const blogData = {
      ...blog.toObject(),
      authorName,
      authorImage,
    };

    return res.status(200).json({
      success: true,
      blog: blogData,
    });

  } catch (error) {
    console.error('Get Single Blog Error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch blog.',
    });
  }
};

// ======================================
// GET LOGGED-IN USER'S BLOGS
// ======================================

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

// ======================================
// ADMIN: GET ALL BLOGS INCLUDING DRAFTS
// ======================================

const getAdminBlogs = async (req, res) => {
  try {
    const {
      search = '',
      status = '',
      category = '',
      page = 1,
      limit = 20,
    } = req.query;

    const currentPage = Math.max(1, Number(page) || 1);
    const pageLimit = Math.min(100, Math.max(1, Number(limit) || 20));

    const filter = {};

    if (['draft', 'published'].includes(status)) {
      filter.status = status;
    }

    if (category && ['Travel', 'Food', 'sketech'].includes(category)) {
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
        { authorName: { $regex: escapedSearch, $options: 'i' } },
      ];
    }

    const [blogs, totalBlogs, publishedCount, draftCount, allCount] =
      await Promise.all([
        Blog.find(filter)
          .select('-content')
          .sort({ updatedAt: -1 })
          .skip((currentPage - 1) * pageLimit)
          .limit(pageLimit)
          .lean(),

        Blog.countDocuments(filter),
        Blog.countDocuments({ status: 'published' }),
        Blog.countDocuments({ status: 'draft' }),
        Blog.countDocuments(),
      ]);

    return res.status(200).json({
      success: true,
      blogs,
      stats: {
        total: allCount,
        published: publishedCount,
        drafts: draftCount,
      },
      pagination: {
        totalBlogs,
        currentPage,
        totalPages: Math.ceil(totalBlogs / pageLimit),
      },
    });
  } catch (error) {
    console.error('Get Admin Blogs Error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch admin blogs.',
    });
  }
};

// ======================================
// ADMIN: GET ONE BLOG BY ID
// ======================================

const getAdminBlog = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid blog ID.',
      });
    }

    const blog = await Blog.findById(id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found.',
      });
    }

    return res.status(200).json({
      success: true,
      blog,
    });
  } catch (error) {
    console.error('Get Admin Blog Error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch blog.',
    });
  }
};

// ======================================
// UPDATE BLOG
// Normal users: own blogs only
// Admins: any blog
// ======================================

const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid blog ID.',
      });
    }

    const filter = { _id: id };

    if (!req.isAdmin) {
      filter.authorId = req.userId;
    }

    const blog = await Blog.findOne(filter);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found or you do not have permission.',
      });
    }

    if (req.body.title !== undefined) {
      if (!req.body.title.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Blog title cannot be empty.',
        });
      }

      blog.title = req.body.title.trim();
    }

    if (req.body.category !== undefined) {
      blog.category = req.body.category;
    }

    if (req.body.description !== undefined) {
      blog.description = req.body.description.trim();
    }

    if (req.body.status !== undefined) {
      blog.status = req.body.status;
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

    if (req.file?.cloudinaryUrl) {
      blog.coverImage = req.file.cloudinaryUrl;
    }

    await blog.save();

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

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'A blog with this title already exists.',
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Failed to update blog.',
    });
  }
};

// ======================================
// DELETE BLOG
// ONLY ADMIN CAN DELETE
// ======================================

const deleteBlog = async (req, res) => {
  try {
    if (!req.isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Only the administrator can delete blogs.',
      });
    }

    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid blog ID.',
      });
    }

    const blog = await Blog.findByIdAndDelete(id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found.',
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

// ======================================
// EXPORT CONTROLLERS
// ======================================

module.exports = {
  createBlog,
  getBlogs,
  getSingleBlog,
  getMyBlogs,
  getAdminBlogs,
  getAdminBlog,
  updateBlog,
  deleteBlog,
};
