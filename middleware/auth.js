const jwt = require('jsonwebtoken');

const requireAuth = (req, res, next) => {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) return res.status(401).json({ message: 'Authentication required' });
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    return res.status(500).json({ message: 'Authentication is not configured' });
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET, { issuer: 'e-commerce-api' });
    req.user = { id: payload.sub, role: payload.role };
    return next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

const requireAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') return res.status(403).json({ message: 'Administrator access required' });
  return next();
};

const requireSelf = (req, res, next) => {
  const body = req.body || {};
  const requestedUserId = req.params.userId || body.userId || body.user;
  if (requestedUserId && requestedUserId.toString() !== req.user.id) {
    return res.status(403).json({ message: 'You can only access your own account data' });
  }
  return next();
};

module.exports = { requireAuth, requireAdmin, requireSelf };
