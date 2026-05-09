const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Workout = sequelize.define('Workout', {
 nombre: {
 type: DataTypes.STRING,
 allowNull: false
 },
 ejercicio: {
 type: DataTypes.STRING,
 allowNull: false
 },
 series: {
 type: DataTypes.INTEGER,
 allowNull: false
 },
 repeticiones: {
 type: DataTypes.INTEGER,
 allowNull: false
 },
 nivel: {
 type: DataTypes.STRING,
 allowNull: false
 }
});
module.exports = Workout;
