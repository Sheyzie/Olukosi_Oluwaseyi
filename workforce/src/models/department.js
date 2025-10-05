const { DataTypes } = require('sequelize');
const sequelize = require('../db/db');

module.exports = (sequelize, DataTypes) => {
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

    Department.associate = (models) => {
        
        Department.hasMany(models.Employee, { foreignKey: 'departmentId', as: 'employees' });

    }

    return Department
}

// module.exports = Department;