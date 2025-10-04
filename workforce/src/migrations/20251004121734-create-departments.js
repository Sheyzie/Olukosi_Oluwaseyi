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
    await queryInterface.createTable('departments', {
      id: { 
        type: Sequelize.DataTypes.BIGINT.UNSIGNED, 
        primaryKey: true, 
        autoIncrement: true 
      },
      name: { 
        type: Sequelize.DataTypes.STRING, 
        allowNull: false, 
        unique: true 
      },
      createdAt: { 
        type: Sequelize.DataTypes.DATE, 
        field: 'created_at',
        defaultValue: Sequelize.DataTypes.NOW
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
    await queryInterface.dropTable('departments')
  }
};
