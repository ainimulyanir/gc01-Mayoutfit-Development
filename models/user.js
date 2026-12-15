'use strict';
const {
  Model
} = require('sequelize');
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
  User.init({username: {
    DataTypes: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: `username is Required`
        },
        notEmpty: {
          msg: `username is Required`
        }
      }
    },
    email: {
    DataTypes: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: `email is Required`
        },
        notEmpty: {
          msg: `email is Required`
        }
      }
    },
    password: {
    DataTypes: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: `passwaord is Required`
        },
        notEmpty: {
          msg: `password is Required`
        }
      },
      min: {
        args: 1,
        msg: `password min 5 character`
      }
    },
    role: {
    DataTypes: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: `role is Required`
        },
        notEmpty: {
          msg: `role is Required`
        }
      }
    },
    phoneNumber: {
    DataTypes: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: `Phone Number is Required`
        },
        notEmpty: {
          msg: `Phone Number is Required`
        }
      }
    },
    address: {
    DataTypes: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: `Address is Required`
        },
        notEmpty: {
          msg: `Address is Required`
        }
      }
    }
  }, {
    sequelize,
    modelName: 'User',
  });
  return User;
};