
const multer = require('multer');
const cloudinary = require('../config/cloudinary');

// Store the image temporarily in memory before uploading to Cloudinary.
const storage = multer.memoryStorage();

const allowedMimeTypes = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
];

const upload = multer({
  storage,

  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
    files: 1,
  },

  fileFilter: (req, file, callback) => {
    if (!allowedMimeTypes.includes(file.mimetype)) {
      return callback(
        new Error('Only JPG, PNG, WEBP and GIF images are allowed.')
      );
    }

    callback(null, true);
  },
});


// Receive the image from the frontend.
const uploadBlogImage = (req, res, next) => {
  upload.single('coverImage')(req, res, (error) => {
    if (error) {
      const message =
        error.code === 'LIMIT_FILE_SIZE'
          ? 'Image size must be less than 5 MB.'
          : error.message || 'Image upload failed.';

      return res.status(400).json({
        success: false,
        message,
      });
    }

    next();
  });
};


// Upload the received image to Cloudinary.
const uploadToCloudinary = async (req, res, next) => {
  try {
    // Cover image is optional.
    if (!req.file) {
      return next();
    }

    const requiredEnvVariables = [
      'CLOUDINARY_CLOUD_NAME',
      'CLOUDINARY_API_KEY',
      'CLOUDINARY_API_SECRET',
    ];

    const missingVariables = requiredEnvVariables.filter(
      (key) => !process.env[key]
    );

    if (missingVariables.length > 0) {
      return res.status(500).json({
        success: false,
        message: 'Cloudinary configuration is incomplete.',
      });
    }

    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: 'laspiran/blog-covers',
          resource_type: 'image',
        },
        (error, uploadedImage) => {
          if (error) {
            return reject(error);
          }

          resolve(uploadedImage);
        }
      );

      stream.end(req.file.buffer);
    });

    // Make the uploaded image details available to the controller.
    req.file.cloudinaryUrl = result.secure_url;
    req.file.cloudinaryPublicId = result.public_id;

    next();
  } catch (error) {
    console.error('Cloudinary Upload Error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to upload the image. Please try again.',
    });
  }
};


module.exports = {
  uploadBlogImage,
  uploadToCloudinary,
};
