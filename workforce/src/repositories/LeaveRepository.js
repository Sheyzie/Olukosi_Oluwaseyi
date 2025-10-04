const LeaveRequest = require('../models/leaveRequest');
const Employee = require('../models/employee');


class LeaveRequestRepository {
    async create(data) {
        return LeaveRequest.create(data);
    }

    async findById(id, includeEmployee = false) {
        return LeaveRequest.findByPk(id, {
            include: includeEmployee ? [{ model: Employee }] : []
        });
    }

    async listByEmployee(employeeId, limit = 10, offset = 0) {
        return LeaveRequest.findAll({
            where: { employeeId },
            limit,
            offset,
            order: [['created_at', 'DESC']],
            include: [{ model: Employee }] 
        });
    }
}


module.exports = new LeaveRequestRepository()
