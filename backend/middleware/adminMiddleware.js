
const adminMiddleware = (req, res, next) => {
    const adminUserId = process.env.ADMIN_CLERK_USER_ID?.trim();
    const loggedInUserId = req.userId?.trim();

    if (!adminUserId) {
        console.error('ADMIN_CLERK_USER_ID is missing from backend .env');

        return res.status(500).json({
            success: false,
            message: 'Admin configuration is missing.'
        });
    }

    if (!loggedInUserId) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required.'
        });
    }

    if (loggedInUserId !== adminUserId) {
        console.log('Admin authentication failed:', {
            loggedInUserId,
            configuredAdmin: adminUserId
        });

        return res.status(403).json({
            success: false,
            message: 'Access denied. Admin permission required.'
        });
    }

    req.isAdmin = true;
    next();
};

module.exports = adminMiddleware;
