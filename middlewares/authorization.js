const { Product } = require('../models/index');

async function authorizationProduct(req, res, next) {
  try {
    const { id } = req.params;
    const product = await Product.findByPk(id);

    if (!product) {
      throw { 
        name: 'error not found', 
        message: 'Product not found' 
      };
    }

    if (req.user.role === 'admin') {
      return next();
    }

    if (req.user.role === 'staff' && product.AuthorId === req.user.id) {
      return next()
    }

    throw { 
      name: 'Forbidden', 
      message: 'You are not authorized to modify this product' 
    };

  } catch (err) {
    return next(err);
  }
}

function authorizationAdminOnly(req, res, next) {
  try {
    if (req.user.role !== 'admin') {
      throw { 
        name: 'Forbidden', 
        message: 'Admin access only' 
      };
    }

    return next();
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  authorizationProduct,
  authorizationAdminOnly
};