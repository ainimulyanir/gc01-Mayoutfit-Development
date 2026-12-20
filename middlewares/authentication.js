const { User } = require('../models/index');
const { verifyToken } = require('../helpers/jwt');

async function authentication(req, res, next) {
  try {
    
    const { authorization } = req.headers;

    if (!authorization) {
      throw { 
        name: 'Unauthorized', 
        message: 'Invalid or missing token' 
      };
    }

    const [type, token] = authorization.split(' ');
    if (type !== 'Bearer' || !token) {
      throw { 
        name: 'Unauthorized', 
        message: 'Invalid token format' 
      };
    }

    const payload = verifyToken(token);
    const user = await User.findByPk(payload.id);

    if (!user) {
      throw { 
        name: 'Unauthorized', 
        message: 'User not found' 
      };
    }

    req.user = {
      id: user.id,
      email: user.email,
      role: user.role
    };

    return next();
  } catch (err) {
    return next(err);
  }
}

module.exports = authentication;