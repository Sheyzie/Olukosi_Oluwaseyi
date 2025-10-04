const leaveRepo = require('../repositories/LeaveRepository');
const producer = require('../queue/producer');


class LeaveService {
    async createLeave({ employeeId, startDate, endDate }) {
        const leave = await leaveRepo.create({ employeeId, startDate, endDate, status: 'PENDING' });
        
        // publish to queue with unique message id (uuid)
        await producer.publishLeaveRequested({ leaveId: leave.id, employeeId, startDate, endDate });
        return leave;
    }
}


module.exports = new LeaveService();