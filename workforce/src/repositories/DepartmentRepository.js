const { where } = require('sequelize');
const Department = require('../models/department');


class DepartmentRepository {
    async create(data) {
        return Department.create(data);
    }

    async findById(id, includeEmployees = false) {
        return Department.findByPk(id, {
            include: includeEmployees ? [{ model: require('../models/employee') }] : []
        });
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