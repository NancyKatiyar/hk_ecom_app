'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Catogery extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Catogery.hasMany(models.Products,{
        foreignKey:"cat_id"
      })
    }
  }
  Catogery.init({
    catogery_name: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Catogery',
    tableName:"catogeries"
  });
  return Catogery;
};