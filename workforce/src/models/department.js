const { DataTypes } = require('sequelize');
const sequelize = require('../db');


const Department = sequelize.define('Department', {
    id: { 
        type: DataTypes.BIGINT.UNSIGNED, 
        primaryKey: true, 
        autoIncrement: true 
    },
    name: { 
        type: DataTypes.STRING, 
        allowNull: false, 
        unique: true 
    },
    createdAt: { 
        type: DataTypes.DATE, 
        field: 'created_at' 
    }
}, { tableName: 'departments', timestamps: false });


module.exports = Department;