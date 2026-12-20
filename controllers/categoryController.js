const { Product, Category, User } = require('../models/index');

class Controller {

    static async postAddCategory(req, res, next) {
    try {
      const { name } = req.body;
      const created = await Category.create({ name });
      return res.status(201).json(created);
    } catch (err) {
      return next(err);
    }
  }
  
  static async getAllCategories(req, res, next) {
    try {
      const categories = await Category.findAll({
        order: [['id', 'ASC']]
      });
      return res.status(200).json(categories);
    } catch (err) {
      return next(err);
    }
  }

  static async updateCategoryById(req, res, next) {
    try {
      const category = await Category.findByPk(req.params.id);
      
      if (!category) {
        throw { name: 'error not found' }
      }

      const { name } = req.body;
      await category.update({ name });
      return res.status(200).json(category);
    } catch (err) {
      return next(err);
    }
  }

  static async deleteCategoryById(req, res, next) {
  try {
    const { id } = req.params;

    const category = await Category.findByPk(id);

    if (!category) {
      throw { name: 'error not found' };
    }

    await category.destroy();

    return res.status(200).json({
      message: 'Category success to delete'
    });

  } catch (err) {
    return next(err);
  }
}

}
module.exports = Controller