const Sequelize = require("sequelize");
const sequelize = require("../util/database");

const Campaign = sequelize.define("campaign", {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true
  },
  title: {
    type: Sequelize.STRING,
    allowNull: false
  },
  slug: {
    type: Sequelize.STRING,
    allowNull: false,
    unique: true
  },
  productId: {
    type: Sequelize.INTEGER,
    allowNull: true
  },
  productTitle: {
    type: Sequelize.STRING,
    allowNull: true
  },
  offerPrice: {
    type: Sequelize.DOUBLE,
    allowNull: false,
    defaultValue: 0
  },
  oldPrice: {
    type: Sequelize.DOUBLE,
    allowNull: true,
    defaultValue: 0
  },
  timerHours: {
    type: Sequelize.INTEGER,
    allowNull: false,
    defaultValue: 24
  },
  heroTitle: {
    type: Sequelize.STRING,
    allowNull: true
  },
  heroSubtitle: {
    type: Sequelize.TEXT,
    allowNull: true
  },
  description: {
    type: Sequelize.TEXT,
    allowNull: true
  },
  mainImage: {
    type: Sequelize.STRING,
    allowNull: true
  },
  galleryImages: {
    type: Sequelize.TEXT,
    allowNull: true
  },
  badgeText: {
    type: Sequelize.STRING,
    allowNull: true,
    defaultValue: ""
  },
  buttonText: {
    type: Sequelize.STRING,
    allowNull: true,
    defaultValue: "অর্ডার করুন"
  },
  features: {
    type: Sequelize.TEXT,
    allowNull: true
  },
  benefits: {
    type: Sequelize.TEXT,
    allowNull: true
  },
  deliveryText: {
    type: Sequelize.TEXT,
    allowNull: true
  },
  insideDhakaCharge: {
    type: Sequelize.DOUBLE,
    allowNull: false,
    defaultValue: 60
  },
  outsideDhakaCharge: {
    type: Sequelize.DOUBLE,
    allowNull: false,
    defaultValue: 120
  },
  themeColor: {
    type: Sequelize.STRING,
    allowNull: false,
    defaultValue: "#e11d48"
  },
  footerText: {
    type: Sequelize.STRING,
    allowNull: true,
    defaultValue: ""
  },
  status: {
    type: Sequelize.BOOLEAN,
    allowNull: false,
    defaultValue: true
  }
});

module.exports = Campaign;
