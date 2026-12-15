var jwt = require('jsonwebtoken');

function generateJWT(payload) {
  var token = jwt.sign(payload, 'secret');

  return token
}

function verifyJWT(token) {
  var payload = jwt.verify(token, 'secret')

  return payload
}

module.exports = {
  generateJWT,
  verifyJWT
}