const jwt = require('jsonwebtoken');

// protects a route: the request must carry a valid token
// the frontend sends it in a header:   Authorization: Bearer <token>

function requireLogin(req, res, next) {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;

    if (!token) {
        return res.status(401).json({ message: 'Please log in first' });
    }

    try {
        // checks the signature and the expiry time, then gives back what we put inside
        req.user = jwt.verify(token, process.env.JWT_SECRET);   // { id, name, iat, exp }
        next();
    } catch (error) {
        res.status(401).json({ message: 'Your session is not valid or has expired. Please log in again.' });
    }
}

module.exports = requireLogin;
