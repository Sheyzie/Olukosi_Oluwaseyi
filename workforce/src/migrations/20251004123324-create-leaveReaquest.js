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
    await queryInterface.createTable('leave_requests', {
      id: { 
          type: Sequelize.DataTypes.BIGINT.UNSIGNED, 
          primaryKey: true, 
          autoIncrement: true 
      },
      employeeId: { 
          type: Sequelize.DataTypes.BIGINT.UNSIGNED, 
          field: 'employee_id',
          references: {
            model: 'employees',    // name of the table
            key: 'id'                // column in the departments table
          },
          onDelete: 'CASCADE' 
      },
      startDate: { 
          type: Sequelize.DataTypes.DATEONLY, 
          field: 'start_date' 
      },
      endDate: { 
          type: Sequelize.DataTypes.DATEONLY, 
          field: 'end_date' 
      },
      status: { 
          type: Sequelize.DataTypes.ENUM('PENDING','PENDING_APPROVAL','APPROVED','REJECTED'), 
          defaultValue: 'PENDING' 
      },
      createdAt: { 
          type: Sequelize.DataTypes.DATE, 
          field: 'created_at',
          defaultValue: Sequelize.DataTypes.NOW
  
      }
    }, {
      indexes: [
    {
      name: 'idx_leave_employee_createdAt',
      fields: ['employee_id', 'created_at'], 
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
    await queryInterface.dropTable('leave_requests')
  }
};
