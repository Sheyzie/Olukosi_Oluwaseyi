const Employee = require('../models/employee');


class EmployeeRepository {
    async create(data) {
        return Employee.create(data);
    }

    async findById(id, includeLeave = false) {
        return Employee.findByPk(id, {
            include: includeLeave ? [{ model: require('../models/leaveRequest') }] : []
        });
    }

    async listByDepartment(departmentId, limit = 10, offset = 0) {
        return Employee.findAll({ where: { departmentId }, limit, offset, order: [['created_at','DESC']] });
    }
}

module.exports = new EmployeeRepository();