
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { clerkMiddleware } = require('@clerk/express');

const connectDB = require('./config/db');
const blogRoutes = require('./routes/blogRoutes');

const app = express();


// -------------------- CLERK AUTHENTICATION --------------------

if (
  !process.env.CLERK_PUBLISHABLE_KEY ||
  !process.env.CLERK_SECRET_KEY
) {
  console.error('Clerk environment variables are missing.');
  process.exit(1);
}

app.use(
  clerkMiddleware({
    debug: true,
  })
);

// Clerk middleware should be registered early.
app.use(
  clerkMiddleware({
    publishableKey: process.env.CLERK_PUBLISHABLE_KEY,
    secretKey: process.env.CLERK_SECRET_KEY,
    debug: true,
  })
);

// -------------------- CORS CONFIGURATION --------------------

const allowedOrigins = [
  process.env.CLIENT_URL,
  'http://localhost:5173',
  'http://127.0.0.1:5173',
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error('Not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// -------------------- BODY PARSING --------------------

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// -------------------- HEALTH CHECK --------------------

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'LasPiran API is running.',
    timestamp: new Date().toISOString(),
  });
});

// -------------------- BLOG ROUTES --------------------

app.use('/api/blogs', blogRoutes);

// -------------------- 404 HANDLER --------------------

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// -------------------- GLOBAL ERROR HANDLER --------------------

app.use((error, req, res, next) => {
  console.error('Server Error:', error);

  if (res.headersSent) {
    return next(error);
  }

  res.status(error.status || 500).json({
    success: false,
    message:
      error.message === 'Not allowed by CORS'
        ? error.message
        : 'Internal server error.',
  });
});

// -------------------- START SERVER --------------------

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`LasPiran backend running on port ${PORT}`);
    });
  } catch (error) {
    console.error('CLERK TOKEN VERIFICATION FAILED:', {
  name: error.name,
  code: error.code,
  message: error.message,
  status: error.status,
});
    console.error('Server startup failed:', error.message);
    process.exit(1);
  }
};

startServer();

module.exports = app;
