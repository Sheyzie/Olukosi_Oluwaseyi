const { DataTypes } = require('sequelize');
const sequelize = require('../db/db');
const Department = require('./department');


const Employee = sequelize.define('Employee', {
    id: { 
        type: DataTypes.BIGINT.UNSIGNED, 
        primaryKey: true, 
        autoIncrement: true 
    },
    name: { 
        type: DataTypes.STRING, 
        allowNull: false 
    },
    email: { 
        type: DataTypes.STRING, 
        allowNull: false, 
        unique: true 
    },
    departmentId: { 
        type: DataTypes.BIGINT.UNSIGNED, 
        field: 'department_id' 
    },
    createdAt: { 
        type: DataTypes.DATE, 
        field: 'created_at' 
    }
}, { tableName: 'employees', timestamps: false });

Employee.belongsTo(Department, { foreignKey: 'departmentId' });

Employee.hasMany(require('./leaveRequest'), { foreignKey: 'employeeId' });


module.exports = Employee;