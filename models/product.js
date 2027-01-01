const Sequelize = require("sequelize");

const sequelize = require("../util/database");

const Product = sequelize.define("product", {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true,
  },
  title: Sequelize.STRING,
  price: {
    type: Sequelize.DOUBLE,
    allowNull: false,
  },
  imageUrl: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  description: {
    type: Sequelize.TEXT,
    allowNull: false,
  },
  category: {
    type: Sequelize.STRING,
    allowNull: true,
    defaultValue: "General",
  },
  subCategory: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  oldPrice: {
    type: Sequelize.DOUBLE,
    allowNull: true,
  },
  isHotDeal: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  isFreeDelivery: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  stock: {
    type: Sequelize.INTEGER,
    defaultValue: 50,
    allowNull: true,
  },
  purchasePrice: {
    type: Sequelize.DOUBLE,
    defaultValue: 0,
    allowNull: true,
  },
  images: {
    type: Sequelize.TEXT,
    allowNull: true,
  },
  deliveryNote: {
    type: Sequelize.STRING(500),
    allowNull: true,
  },
  childCategory: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  brand: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  colors: {
    type: Sequelize.TEXT,
    allowNull: true,
  },
  sizes: {
    type: Sequelize.TEXT,
    allowNull: true,
  },
  sku: {
    type: Sequelize.STRING(100),
    allowNull: true,
  },
});

module.exports = Product;
