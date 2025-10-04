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
    await queryInterface.createTable('employees', {
      id: { 
        type: Sequelize.DataTypes.BIGINT.UNSIGNED, 
        primaryKey: true, 
        autoIncrement: true 
      },
      name: { 
        type: Sequelize.DataTypes.STRING, 
        allowNull: false 
      },
      email: { 
        type: Sequelize.DataTypes.STRING, 
        allowNull: false, 
        unique: true 
      },
      departmentId: { 
        type: Sequelize.DataTypes.BIGINT.UNSIGNED, 
        field: 'department_id',
        references: {
          model: 'departments',    // name of the table
          key: 'id'                // column in the departments table
        },
        onDelete: 'SET NULL' 
      },
      createdAt: { 
        type: Sequelize.DataTypes.DATE, 
        field: 'created_at', 
        defaultValue: Sequelize.DataTypes.NOW
      }
    }, {
      indexes: [
    {
      name: 'idx_employees_department_createdAt',
      fields: ['department_id', 'created_at'], 
    }
  ]
    })
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    await queryInterface.dropTable('employees')
  }
};
