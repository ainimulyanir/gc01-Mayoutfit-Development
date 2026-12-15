const { Product, Category, User } = require('../models');
const { Op } = require('sequelize');

class ProductController {
  static async list(req, res) {
    try {
      const { categoryId, search } = req.query;
      const where = {};

      if (categoryId) {
        where.CategoryId = Number(categoryId);
      }
      if (search && search.trim() !== '') {
        where.name = { [Op.iLike]: `%${search.trim()}%` };
      }

      const [products, categories] = await Promise.all([
        Product.findAll({
          where,
          include: [Category, User],
          order: [['id', 'ASC']]
        }),
        Category.findAll({ order: [['id', 'ASC']] })
      ]);

      res.render('products/index', {
        title: 'Katalog Produk - Mayoutfit',
        products,
        categories,
        selectedCategoryId: categoryId || '',
        searchQuery: search || ''
      });
    } catch (err) {
      console.error(err);
      res.status(500).send(err.message);
    }
  }

  static async detail(req, res) {
    try {
      const { id } = req.params;
      const product = await Product.findByPk(id, {
        include: [Category, User]
      });

      if (!product) {
        return res.status(404).send('Produk tidak ditemukan');
      }

      res.render('products/detail', {
        title: `${product.name} - Mayoutfit`,
        product
      });
    } catch (err) {
      console.error(err);
      res.status(500).send(err.message);
    }
  }

  static async addForm(req, res) {
    try {
      const [categories, users] = await Promise.all([
        Category.findAll({ order: [['id', 'ASC']] }),
        User.findAll({ order: [['id', 'ASC']] })
      ]);

      res.render('products/add', {
        title: 'Tambah Produk - Mayoutfit',
        categories,
        users
      });
    } catch (err) {
      console.error(err);
      res.status(500).send(err.message);
    }
  }

  static async create(req, res) {
    try {
      const { name, description, price, stock, imgUrl, CategoryId, AuthorId } = req.body;

      await Product.create({
        name,
        description,
        price: Number(price),
        stock: Number(stock),
        imgUrl: imgUrl || 'https://placehold.co/600x800?text=Mayoutfit',
        CategoryId: Number(CategoryId),
        AuthorId: Number(AuthorId)
      });

      res.redirect('/products');
    } catch (err) {
      console.error(err);
      res.status(500).send(err.message);
    }
  }

  static async editForm(req, res) {
    try {
      const { id } = req.params;
      const [product, categories, users] = await Promise.all([
        Product.findByPk(id),
        Category.findAll({ order: [['id', 'ASC']] }),
        User.findAll({ order: [['id', 'ASC']] })
      ]);

      if (!product) {
        return res.status(404).send('Produk tidak ditemukan');
      }

      res.render('products/edit', {
        title: `Edit ${product.name} - Mayoutfit`,
        product,
        categories,
        users
      });
    } catch (err) {
      console.error(err);
      res.status(500).send(err.message);
    }
  }

  static async update(req, res) {
    try {
      const { id } = req.params;
      const { name, description, price, stock, imgUrl, CategoryId, AuthorId } = req.body;

      const product = await Product.findByPk(id);
      if (!product) {
        return res.status(404).send('Produk tidak ditemukan');
      }

      await product.update({
        name,
        description,
        price: Number(price),
        stock: Number(stock),
        imgUrl: imgUrl || product.imgUrl,
        CategoryId: Number(CategoryId),
        AuthorId: Number(AuthorId)
      });

      res.redirect(`/products/${id}`);
    } catch (err) {
      console.error(err);
      res.status(500).send(err.message);
    }
  }

  static async delete(req, res) {
    try {
      const { id } = req.params;
      await Product.destroy({ where: { id: Number(id) } });
      res.redirect('/products');
    } catch (err) {
      console.error(err);
      res.status(500).send(err.message);
    }
  }
}

module.exports = ProductController;