const { User } = require('../models/index');
const { comparePassword } = require('../helpers/bcrypt');
const { signToken } = require('../helpers/jwt');

class Controller {

  static async register(req, res, next) {
    try {
      const { username, email, password, phoneNumber, address, role } = req.body;

      if (!username || !email || !password) {
        throw { name: 'BadRequest', message: 'Username, Email and password are required' };
      }

      const newUser = await User.create({
        username,
        email,
        password,
        phoneNumber,
        address,
        role: "staff"
      });

      return res.status(201).json({
        message: `user ${newUser.username} has been created`,
        user: {
          username: newUser.username,
          email: newUser.email,
          role: newUser.role
        }

      });
    } catch (err) {
      return next(err);
    }
  }

  static async login(req, res, next) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        throw { name: 'BadRequest', message: 'email and password are required' };
      }

      const user = await User.findOne({
        where: { email }
      });

      if (!user || !comparePassword(password, user.password)) {
        throw { name: 'Unauthorized', message: 'invalid email or password' };
      }

      const payload = {
        id: user.id,
        email: user.email,
        role: user.role
      };

      const access_token = signToken(payload);

      return res.status(200).json({
        message: 'login successful',
        access_token,
        user: payload
      });
    } catch (err) {
      return next(err);
    }
  }
}

module.exports = Controller;