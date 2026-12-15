const { Category, Product } = require('../models');

class CategoryController {
  static async list(req, res) {
    try {
      const categories = await Category.findAll({
        include: [Product],
        order: [['id', 'ASC']]
      });

      res.render('categories/index', {
        title: 'Kategori - Mayoutfit',
        categories
      });
    } catch (err) {
      console.error(err);
      res.status(500).send(err.message);
    }
  }
}

module.exports = CategoryController;