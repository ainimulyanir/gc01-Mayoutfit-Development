'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Product extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Product.belongsTo(models.Category, { foreignKey: 'CategoryId' });
      Product.belongsTo(models.User, { foreignKey: 'AuthorId' });
    }
  }
  Product.init({
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: `name is required`
        },
        notNull: {
          msg: `name is required`
        }
      }
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: `description is required`
        },
        notNull: {
          msg: `description is required`
        }
      }
    },
    price: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: `price is required`
        },
        notNull: {
          msg: `price is required`
        },
        min: {
          args: [100_000],
          msg: `minimum price is 100000`
        }
      }
    },
    stock: DataTypes.INTEGER,
    imgUrl: DataTypes.STRING,
    CategoryId: {
      type: DataTypes.INTEGER,
      field: 'CategoryId',
      allowNull: false,
      validate: {
        notEmpty: {
          msg: `CategoryId is required`
        },
        notNull: {
          msg: `CategoryId is required`
        }
      }
    },
    AuthorId: {
      type: DataTypes.INTEGER,
      field: 'AuthorId',
      allowNull: false,
      validate: {
        notEmpty: {
          msg: `AuthorId is required`
        },
        notNull: {
          msg: `AuthorId is required`
        }
      }
    }
  }, {
    sequelize,
    modelName: 'Product',
  });
  return Product;
};