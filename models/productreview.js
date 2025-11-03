'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ProductReview extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      ProductReview.belongsTo(models.Products,{
        foreignKey:"product_id"
      })

      ProductReview.belongsTo(models.User,{
        foreignKey:"user_id"
      })

      
    }
  }
  ProductReview.init({
    title: DataTypes.STRING,
    description: DataTypes.STRING,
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
    }
  }, {
    sequelize,
    modelName: 'ProductReview',
    tableName:"productreviews"
  });
  return ProductReview;
};