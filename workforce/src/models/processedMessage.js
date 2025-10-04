const { DataTypes } = require('sequelize');
const sequelize = require('../db');


const ProcessedMessage = sequelize.define('ProcessedMessage', {
    message_id: { 
        type: DataTypes.UUID,
        primaryKey: true,
        allowNull: false,
        defaultValue: DataTypes.UUIDV4,
    },
    processed_at: { 
        type: DataTypes.DATE, 
        allowNull: false 
    }
}, { 
    tableName: 'processedMessages', 
    timestamps: false 
});
