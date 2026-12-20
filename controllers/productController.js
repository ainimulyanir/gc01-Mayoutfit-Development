const { Product, Category, User } = require('../models/index');
const { ImageKit } = require('@imagekit/nodejs');


class Controller {
  static async getAllProducts(req, res, next) {
    try {
      const products = await Product.findAll({
        include: [
          Category,
          {
            model: User,
            attributes: { exclude: ['password'] }
          }
        ],
        order: [['id', 'ASC']]
      });

      return res.status(200).json({
        message: `Succeed read products`,
        products
      });
      
    } catch (err) {
      return next(err);
    }
  }

  static async getProductsById(req, res, next) {
    try {
      const { id } = req.params;
      const product = await Product.findByPk(id, {
        include: [
          Category,
          {
            model: User,
            attributes: { exclude: ['password'] }
          }
        ]
      });

      if (!product) {
        return res.status(404).json({
          message: 'NotFound'
        });
      }

      return res.status(200).json(product);
    } catch (err) {
      return next(err);
    }
  }

  static async postAddProduct (req, res, next) {
    try {
      
      const { name, description, price, stock, CategoryId, imgUrl } = req.body;  

      const newProduct = await Product.create({
        name,
        description,
        price,
        stock,
        imgUrl: imgUrl || "",
        CategoryId,
        AuthorId: req.user.id
      });

      return res.status(201).json({
        message: "Succeed create product",
        product: newProduct
      });

    } catch (err) {
      next(err)
    }
  }

  static async updateProductById(req, res, next) {
    try {
      const { id } = req.params;
      const product = await Product.findByPk(id);

      if (!product) {
        throw { name: 'error not found' }
        
      }

      const { name, description, price, stock, CategoryId } = req.body
      
      await product.update({
        name,
        description,
        price,
        stock,
        CategoryId,
      });

      return res.status(200).json({
        message: `Succeed update products`,
        product
      });
    } catch (err) {
      return next(err);
    }
  }

  static async updateProductImage(req, res, next) {
    try {
      
      const { id } = req.params

      const products = await Product.findByPk(id) 

      if (!products) {
        throw { name: `error not found`}
      }

      const file  = req.file

      if (!file) {
        throw { name: `BadRequest`}
      }

      const client = new ImageKit({
        privateKey: 'private_iL3ksyWyj3hcsxhujIASsYsUO/Y=', // This is the default and can be omitted
      });

      const result = await client.files.upload({
        file: await ImageKit.toFile(Buffer.from(file.buffer), 'image'),
        fileName: file.originalname,
      });

      await products.update({
        imgUrl: result.url
      })

      res.status(200).json({
        message:  `Image Product success to updated`
      })

    } catch (err) {
      next (err)
    }
  }

  static async deleteProductById(req, res, next) {
    try {
      const { id } = req.params;
      const product = await Product.findByPk(id);

      if (!product) {
        throw { name: 'error not found' }

      }

      await product.destroy();
      return res.status(200).json({
        message: 'Product success to delete'
      });
    } catch (err) {
      return next(err);
    }
  }
}

module.exports = Controller;