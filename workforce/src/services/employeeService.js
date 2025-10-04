const employeeRepo = require('../repositories/EmployeeRepository');


class EmployeeService {
    async createEmployee({ name, email, departmentId }) {
        const employee = await employeeRepo.create({ name, email, departmentId });
        return employee
    }

    async getEmployeeById(id, includeLeave = false){
        const employee = await employeeRepo.findById(id, includeLeave)
        return employee
    }
}


module.exports = new EmployeeService();