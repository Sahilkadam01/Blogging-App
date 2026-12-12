
const { verifyToken } = require('@clerk/backend');

const authMiddleware = async (req, res, next) => {
  try {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Authorization token is missing.',
      });
    }

    const token = authorization.substring(7);

    const authorizedParties = [
      'http://localhost:5173',
      'http://127.0.0.1:5173',
      process.env.FRONTEND_URL,
    ].filter(Boolean);

    const verifiedToken = await verifyToken(token, {
      secretKey: process.env.CLERK_SECRET_KEY,
      authorizedParties,
    });

    req.userId = verifiedToken.sub;

    next();
  } catch (error) {
    console.error('Clerk authentication failed:', error.message);

    return res.status(401).json({
      success: false,
      message: 'Authentication failed. Please login again.',
    });
  }
};

module.exports = authMiddleware;
