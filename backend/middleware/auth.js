const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'portfolio-dev-secret-change-me';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

/**
 * Creates a signed token for an authenticated user.
 */
function createToken(user) {
    return jwt.sign(
        { sub: String(user._id), email: user.email },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES_IN }
    );
}

/**
 * Middleware that only allows requests carrying a valid bearer token.
 * Protected controllers can read the caller from req.auth.
 */
function requireAuth(req, res, next) {
    const header = req.headers.authorization || '';
    const [scheme, token] = header.split(' ');

    if (scheme !== 'Bearer' || !token) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required. Please sign in.',
        });
    }

    try {
        const payload = jwt.verify(token, JWT_SECRET);
        req.auth = { userId: payload.sub, email: payload.email };
        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired token. Please sign in again.',
        });
    }
}

module.exports = { requireAuth, createToken, JWT_SECRET };
