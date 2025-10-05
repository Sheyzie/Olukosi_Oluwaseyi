const { DataTypes } = require('sequelize');
const sequelize = require('../db/db');


module.exports = (sequelize, DataTypes) => {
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
            field: 'created_at', 
            defaultValue: DataTypes.NOW
        }
    }, { tableName: 'employees', timestamps: false });

    Employee.associate = (models) => {
        Employee.belongsTo(models.Department, {
        foreignKey: 'departmentId',
        as: 'department'
        });
        Employee.hasMany(models.LeaveRequest, { foreignKey: 'employeeId', as: 'leaveRequests'});

    }

    return Employee
}

// module.exports = Employee;