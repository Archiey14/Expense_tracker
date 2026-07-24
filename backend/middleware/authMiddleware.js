const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET;

// middleware that sits in front of any protected route
// pulls the token out of the Authorization header, verifies it,
// and attaches req.userId so the controller knows who's asking
const protect = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Not authorized, no token' });
    }

    // "Bearer <token>" — we only want the token part
    const token = authHeader.split(' ')[1];

    const decoded = jwt.verify(token, JWT_SECRET); // throws if expired or tampered
    req.userId = decoded.id;

    next();
  } catch (err) {
    return res.status(401).json({ message: 'Not authorized, token failed' });
  }
};

module.exports = protect;
