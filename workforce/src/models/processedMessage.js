const { DataTypes } = require('sequelize');
const sequelize = require('../db/db');


module.exports = (sequelize, DataTypes) => {
    const ProcessedMessage = sequelize.define('ProcessedMessage', {
        message_id: { 
            type: DataTypes.UUID,
            primaryKey: true,
            allowNull: false,
            defaultValue: DataTypes.UUIDV4,
        },
        processed_at: { 
            type: DataTypes.DATE, 
            allowNull: false ,
            defaultValue: DataTypes.NOW
        },
        result: { 
            type: DataTypes.STRING, 
            allowNull: true 
        }
    }, { 
        tableName: 'processed_messages', 
        timestamps: false 
    });

    return ProcessedMessage
}


// module.exports = ProcessedMessage
