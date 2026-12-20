const {User, Category, Product} = require('../models/index');
const { Op, where } = require('sequelize');

class Controller {
    static async publicAllProduct(req, res, next) {
    try {

      const { search, sort, filter, page } = req.query

      let where = {}
      
      //search
      if (search) {
        where.name = {
          [Op.iLike]: `%${search}%`
        }
      }

      //sorting
      let order = 'DESC'

      if ( sort && sort !== 'ASC' && sort !== 'DESC') {
        throw {
          name: `BadRequest`,
          message: `Invalid sort`
        }
      }

      if (sort === 'ASC') {
        order = 'ASC'
      }


      //filter

      if (
        filter !== undefined &&
        (!Number.isSafeInteger(Number(filter)) || Number(filter) < 1)
      ) {
        throw {
          name: 'BadRequest',
          message: 'Invalid filter'
        };
      }

      if (filter) {
        where.CategoryId = filter
      }

      //pagination
      const limit = 10;
      const currentPage = page === undefined ? 1 : Number(page)


      if(!Number.isSafeInteger(currentPage) || currentPage < 1) {
        throw {
          name: 'BadRequest',
          message: 'Invalid page'
        }
      }

      const offset = (currentPage - 1) * limit

      const products = await Product.findAll({
        where,
        include: [Category],
        order: [['createdAt', order]],
        limit,
        offset
      });

      return res.status(200).json({
        message: `Succeed read public products`, 
        products
      });

    } catch (err) {
      return next(err);
    }
  }

  static async publicAllProductById(req, res, next) {
    try {
      const { id } = req.params
      const product = await Product.findByPk(id, {
        include: [Category]
      });
      
      if (!product) {
        throw { name: 'error not found' }
      }
      
      return res.status(200).json({
        message: `Succeed read public product`,
        product
      });

    } catch (err) {
      return next(err);
    }
  }

  static async publicAllCategory(req, res, next) {
    try {
      const categories = await Category.findAll({
        order: [['id', 'ASC']]
      });
      return res.status(200).json({
        message: `Succeed read public categories`,
        categories
      });
    } catch (err) {
      return next(err);
    }
  }

}

module.exports = Controller;
