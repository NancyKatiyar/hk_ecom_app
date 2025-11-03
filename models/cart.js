'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Cart extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Cart.belongsTo(models.Products,{
        foreignKey:"product_id",
        as:"Product"
      })

      Cart.belongsTo(models.User,{
        foreignKey:"user_id",
        as:"User"
      })
    }
  }
  Cart.init({
    product_id: {
      type:DataTypes.INTEGER,
      references:{
        model:"Products",
        key:"id"
      }
    },
    user_id:{
      type:DataTypes.INTEGER,
      references:{
        model:"User",
        key:"id"
      }
    },
   quantity: {
       type:DataTypes.STRING,
       allowNull:false
    }
   
  }, {
    sequelize,
    modelName: 'Cart',
    tableName:"carts"
  });
  return Cart;
};