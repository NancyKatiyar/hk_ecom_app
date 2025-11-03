'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Products extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Products.belongsTo(models.Catogery,{
        foreignKey:"cat_id"
      })

      Products.hasMany(models.Order,{
        foreignKey:"product_id"
      })

      Products.hasMany(models.ProductReview,{
        foreignKey:"product_id"
      })

      Products.hasMany(models.Cart,{
        foreignKey:"product_id"
      }) 

      Products.hasMany(models.Payment,{
        foreignKey:"product_id"
      })
    }
  }
  Products.init({
    product_name: DataTypes.STRING,
    description: DataTypes.STRING,
    price: DataTypes.FLOAT,
    quantity: DataTypes.INTEGER,
    image: DataTypes.STRING,
    size: DataTypes.STRING,
    cat_id:{ 
      type:DataTypes.INTEGER,
      references:{
        model:"Catogery",
        key:"id"
      }
    }
  }, {
    sequelize,
    modelName: 'Products',
    tableName:"products"
  });
  return Products;
};