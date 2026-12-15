const { Product, Category } = require('../models');
const ProductController = require('./productController');
const CategoryController = require('./categoryController');

class MainController {
  static async home(req, res) {
    try {
      const [featuredProducts, categories] = await Promise.all([
        Product.findAll({
          include: [Category],
          order: [['id', 'ASC']],
          limit: 4
        }),
        Category.findAll({ order: [['id', 'ASC']] })
      ]);

      res.render('home', {
        title: 'Mayoutfit - Fashion & Outfit Catalog',
        featuredProducts,
        categories
      });
    } catch (err) {
      console.error(err);
      res.status(500).send(err.message);
    }
  }
}

module.exports = {
  MainController,
  ProductController,
  CategoryController
};