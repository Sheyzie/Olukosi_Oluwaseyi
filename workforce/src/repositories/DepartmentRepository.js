const { where } = require('sequelize');
const Department = require('../models/department');


class DepartmentRepository {
    async create(data) {
        return Department.create(data);
    }

    async findById(id, includeEmployees = false, limit = 10, offset = 0) {
        const department = await Department.findByPk(id);

        if (!department || !includeEmployees) {
            return department;
        }

        const employeeRepo = require('./EmployeeRepository')

        const employees = await employeeRepo.listByDepartment(id, limit, offset)

        return {
            ...department.toJSON(),
            employees
        }
    }

    async findByName(name) {
        return Department.findOne({
            where: {
                name
            }
        })
    }
}

module.exports = new DepartmentRepository();