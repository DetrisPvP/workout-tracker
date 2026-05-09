const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
 'workout_tracker',
 'root',
 '',
 {
  host: 'localhost',
  dialect: 'mysql'
 }
);

module.exports = sequelize;
