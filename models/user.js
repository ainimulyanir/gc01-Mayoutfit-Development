'use strict';
const {
  Model
} = require('sequelize');
const { hashPassword } = require('../helpers/bcrypt');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      User.hasMany(models.Product, { foreignKey: 'AuthorId' });
    }
  }
  User.init({
    username: {
      type: DataTypes.STRING,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: {
        msg: `email already exists`
      },
      validate: {
        notNull: {
          msg: `email is Required`
        },
        notEmpty: {
          msg: `email is Required`
        },
        isEmail:{
          msg: `email format is invalid`
        }
      }
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: `password is Required`
        },
        notEmpty: {
          msg: `password is Required`
        },
        len: {
          args: [5, 100],
          msg: `password min 5 character`
        }
      }
    },
    role: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'staff', 
    },
    phoneNumber: {
      type: DataTypes.STRING,
    },
    address: {
      type: DataTypes.STRING,
    }
  }, {
    sequelize,
    modelName: 'User',
    hooks: {
      beforeCreate(user) {
        if(user.password) {
          user.password = hashPassword(user.password);
        }
      },

      beforeUpdate(user) {
        if(user.changed('password') && user.password) {
          user.password = hashPassword(user.password);
        }
      }
    } 
  });
  return User;
};