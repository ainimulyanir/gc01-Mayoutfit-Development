const multer = require('multer');

function errorHandler(error, req, res, next) {
  console.error(error);

  const errorName = error.name;

  // Error validasi Sequelize
  if (
    errorName === 'SequelizeValidationError' ||
    errorName === 'SequelizeUniqueConstraintError'
  ) {
    const messages = error.errors.map((el) => el.message);

    return res.status(400).json({
      message: messages[0],
      errors: messages
    });
  }

  // Error validasi ketika proses create / POST / put / patch
  if (errorName === 'BadRequest') {
    return res.status(400).json({
      message: error.message || 'Bad request'
    });
  }

  // Error upload file menggunakan Multer
  if (error instanceof multer.MulterError) {
    return res.status(400).json({
      message: 'File upload error'
    });
  }

  // Error login
  if (errorName === 'LoginError') {
    return res.status(401).json({
      message: 'Invalid email or password'
    });
  }

  // Error authentication
  if (
    errorName === 'Unauthorized' ||
    errorName === 'Unauthenticated' ||
    errorName === 'JsonWebTokenError' ||
    errorName === 'TokenExpiredError'
  ) {
    return res.status(401).json({
      message: 'Invalid or expired token'
    });
  }

  // Error authorization
  if (errorName === 'Forbidden') {
    return res.status(403).json({
      message: 'Forbidden'
    });
  }

  // Data tidak ditemukan
  if (errorName === 'error not found') {
    return res.status(404).json({
      message: `Data not found`
    });
  }

  // Internal server error
  return res.status(500).json({
    message: 'Internal server error'
  });
}

module.exports = errorHandler;