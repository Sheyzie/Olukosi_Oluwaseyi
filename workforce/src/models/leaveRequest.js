const { DataTypes } = require('sequelize');
const sequelize = require('../db/db');
const Employee = require('./employee');

const LeaveRequest = sequelize.define('LeaveRequest', {
    id: { 
        type: DataTypes.BIGINT.UNSIGNED, 
        primaryKey: true, 
        autoIncrement: true 
    },
    employeeId: { 
        type: DataTypes.BIGINT.UNSIGNED, 
        field: 'employee_id' 
    },
    startDate: { 
        type: DataTypes.DATEONLY, 
        field: 'start_date' 
    },
    endDate: { 
        type: DataTypes.DATEONLY, 
        field: 'end_date' 
    },
    status: { 
        type: DataTypes.ENUM('PENDING','PENDING_APPROVAL','APPROVED','REJECTED'), 
        defaultValue: 'PENDING' 
    },
    createdAt: { 
        type: DataTypes.DATE, 
        field: 'created_at',
        defaultValue: DataTypes.NOW

    }
}, { tableName: 'leave_requests', timestamps: false });

// LeaveRequest.belongsTo(Employee, { foreignKey: 'employeeId' });


module.exports = LeaveRequest;