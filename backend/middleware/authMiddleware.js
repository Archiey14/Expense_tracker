const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_this';

const protect = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Not authorized, no token' });
    }

    const token = authHeader.split(' ')[1]; // "Bearer <token>" -> take the token part

    const decoded = jwt.verify(token, JWT_SECRET); // throws if invalid/expired
    req.userId = decoded.id; // attach user id to the request for later use

    next(); // token is valid, move on to the actual route handler
  } catch (err) {
    return res.status(401).json({ message: 'Not authorized, token failed' });
  }
};

module.exports = protect;