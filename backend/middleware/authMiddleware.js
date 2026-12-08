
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

    const verifiedToken = await verifyToken(token, {
      secretKey: process.env.CLERK_SECRET_KEY,
      authorizedParties: [
        'http://localhost:5173',
        'http://127.0.0.1:5173',
      ],
    });

    req.userId = verifiedToken.sub;

    console.log('CLERK TOKEN VERIFIED:', {
      userId: verifiedToken.sub,
      issuer: verifiedToken.iss,
      authorizedParty: verifiedToken.azp,
    });

    next();
  } catch (error) {
    console.error('CLERK TOKEN VERIFICATION FAILED:', {
      name: error.name,
      code: error.code,
      message: error.message,
      status: error.status,
    });

    return res.status(401).json({
      success: false,
      message: 'Authentication failed. Please login again.',
    });
  }
};

module.exports = authMiddleware;
