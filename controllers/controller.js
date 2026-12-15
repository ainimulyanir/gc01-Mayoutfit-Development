const { User, Category, Product } = require("../models/index");
const { hashPassword, comparePassword } = require("../helpers/bcrypt");
const { where } = require("sequelize");

class Controller {

  static async landingPage(req, res, next){}
  static async register(req, res, next) {
    try {
      const { username, email, password, role, phoneNumber, address } =
        req.body;

      const user = await User.create({
        username,
        email,
        password: hashPassword(password),
        role,
        phoneNumber,
        address,
      });

      res.status(201).json({
        message: `User ${user.username} has been created`,
        UserId: user.id
      });
    } catch (error) {
      res.status(500).send(error);
    }
  }
  static async login(req, res, next) {
    try {
      // const token = generateJWT({
      //     username: user.username,
      //     email: user.email
      // });

      // res.status(200).send({
      //     token: token
      // })

      const { email, password } = req.body;

      const user = await User.findOne({
        where: {
          email: email,
        },
      });

      if (!user) {
        throw {
          message: `user not found`,
        };
      }

      if (!comparePassword(password, user.password)) {
        throw {
          message: `please check your password`,
        };
      }

      res.status(200).json({
        message: "Login successful",
        user: {
            id: user.id,
            username: user.username,
            email: user.email,
            role: user.role
        }
      })

    } catch (error) {
      res.status(500).send(error);
    }
  }
  static async getAddProduct(req, res, next) {}
  static async postAddProduct(req, res, next) {}
  static async getAddCategory(req, res, next) {}
  static async postAddCategory(req, res, next) {}
  static async getAllProducts(req, res, next) {}
  static async getProductsById(req, res, next) {}
  static async getAllCategories(req, res, next) {}
  static async getCategoriesById(req, res, next) {}
  static async PublicAllProduct(req, res, next) {}
  static async PublicAllProductById(req, res, next) {}
  static async UpdateProductById(req, res, next) {}
  static async UpdateCategoryById(req, res, next) {}
  static async deleteProductById(req, res, next) {}
}
module.exports = Controller;
