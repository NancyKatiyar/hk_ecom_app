'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Payment extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Payment.belongsTo(models.Order,{
        foreignKey:"order_id"
      })

        Payment.belongsTo(models.Products,{
        foreignKey:"product_id"
      })

        Payment.belongsTo(models.User,{
        foreignKey:"user_id"
      })
    }
  }
  Payment.init({
    order_id:{
      type:DataTypes.INTEGER,
      references:{
        model:"Order",
        key:"id"
      }
    },
    product_id:{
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
    stripe_payment_id:{
      type:DataTypes.STRING,
    },
    total_amount:{
      type:DataTypes.INTEGER,
    },
    payment_status:{
      type:DataTypes.STRING
    }
  }, {
    sequelize,
    modelName: 'Payment',
  });
  return Payment;
};