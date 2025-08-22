const jwt = require('jsonwebtoken');

function auth(roles = []) {
    // roles param can be a single role string (e.g., 'superadmin') 
    // or an array of roles (e.g., ['superadmin', 'admin'])
    if (typeof roles === 'string') {
        roles = [roles];
    }

    return (req, res, next) => {
        const token = req.header('x-auth-token');

        // Check for token
        if (!token) {
            return res.status(401).json({ msg: 'No token, authorization denied' });
        }

        try {
            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Add user from payload
            req.user = decoded.user;

            // Check for roles
            if (roles.length && !roles.includes(req.user.role)) {
                return res.status(403).json({ msg: 'Access denied' });
            }

            next();
        } catch (e) {
            res.status(400).json({ msg: 'Token is not valid' });
        }
    };
}

module.exports = auth;
