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
  status: {
    type: Sequelize.BOOLEAN,
    allowNull: false,
    defaultValue: true
  }
});

module.exports = Campaign;
