'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    await queryInterface.createTable('processed_messages', {
      message_id: { 
          type: Sequelize.DataTypes.UUID,
          primaryKey: true,
          allowNull: false,
          defaultValue: Sequelize.DataTypes.UUIDV4,
      },
      processed_at: { 
          type: Sequelize.DataTypes.DATE, 
          allowNull: false ,
          defaultValue: Sequelize.DataTypes.NOW
      },
      result: { 
          type: Sequelize.DataTypes.STRING, 
          allowNull: true 
      }
    })
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    await queryInterface.dropTable('processed_messages')
  }
};
