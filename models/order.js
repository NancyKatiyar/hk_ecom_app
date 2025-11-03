'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Order extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Order.belongsTo(models.Products,{
        foreignKey:"product_id",
        as:"Product"
      })

    Order.belongsTo(models.User,{
      foreignKey:"user_id",
        as: "User",
    })

    Order.hasMany(models.Payment,{
      foreignKey:"order_id"
    })
    }
  }
  Order.init({
    product_id: {
     type:DataTypes.INTEGER,
     references:{
      model:"Products",
      key:"id"
     } 
    },

    user_id: {
      type:DataTypes.INTEGER,
     references:{
      model:"User",
      key:"id"
     }
    },
    total_amount: {type:DataTypes.FLOAT},
    status:{
      type:DataTypes.STRING
    }
  }, {
    sequelize,
    modelName: 'Order',
    tableName:"orders"
  });
  return Order;
};