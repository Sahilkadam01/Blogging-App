
const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema(
    {
        blogId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Blog',
            required: true,
            index: true,
        },

        authorId: {
            type: String,
            required: true,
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

        text: {
            type: String,
            required: [true, 'Comment cannot be empty.'],
            trim: true,
            maxlength: 2000,
        },
    },
    {
        timestamps: true,
    }
);

commentSchema.index({ blogId: 1, createdAt: -1 });

module.exports = mongoose.model('Comment', commentSchema);
