import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const getTokenFromHeader = (authHeader = '') => {
  const [scheme, token] = authHeader.split(' ');
  if (scheme?.toLowerCase() !== 'bearer') {
    return null;
  }
  return token;
};

export const protect = async (req, res, next) => {
  try {
    const token = getTokenFromHeader(req.headers.authorization);
    if (!token) {
      return res.status(401).json({ success: false, error: 'Authentication required' });
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET || 'dev_jwt_secret_change_me');
    const user = await User.findById(payload.userId).select('_id name email');

    if (!user) {
      return res.status(401).json({ success: false, error: 'Invalid token user' });
    }

    req.user = user;
    return next();
  } catch (error) {
    return res.status(401).json({ success: false, error: 'Invalid or expired token' });
  }
};
