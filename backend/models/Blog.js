
const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Blog title is required'],
      trim: true,
      maxlength: 200,
    },

    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },

    description: {
      type: String,
      required: [true, 'Blog description is required'],
      trim: true,
      maxlength: 500,
    },

    content: {
      type: String,
      required: [true, 'Blog content is required'],
    },

    coverImage: {
      type: String,
      default: '',
    },

    coverImagePublicId: {
      type: String,
      default: '',
    },

    category: {
      type: String,
      required: [true, 'Blog category is required'],
      enum: ['Travel', 'Food', 'Sketech', 'Development', 'Technology', 'Design'],
    },

    authorId: {
      type: String,
      required: [true, 'Author ID is required'],
      index: true,
    },

    authorName: {
      type: String,
      default: 'Anonymous',
      trim: true,
    },

    authorImage: {
      type: String,
      default: '',
    },

    authorBio: {
      type: String,
      default: '',
    },

    status: {
      type: String,
      enum: ['draft', 'published'],
      default: 'draft',
      index: true,
    },

    views: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);


// Automatically generate a unique slug from the title.
blogSchema.pre('validate', async function () {
  if (this.isNew || this.isModified('title')) {
    const baseSlug = this.title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    if (!baseSlug) {
      throw new Error('A valid blog title is required to generate a slug.');
    }

    let slug = baseSlug;
    let count = 1;

    while (
      await mongoose.models.Blog.exists({
        slug,
        _id: { $ne: this._id },
      })
    ) {
      slug = `${baseSlug}-${count}`;
      count++;
    }

    this.slug = slug;
  }
});


const Blog = mongoose.model('Blog', blogSchema);

module.exports = Blog;
