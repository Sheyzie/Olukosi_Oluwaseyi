const departmentRepo = require('../repositories/DepartmentRepository');


class DepartmentService {
    async createDepartment({ name }) {
        const department = await departmentRepo.create({ name });
        return department
    }

    async getDepartmentById(id, includeEmployees = false, limit = 10, offset = 0){
        const department = await departmentRepo.findById(id, includeEmployees, limit, offset)
        return department
    }

    async getDepartmentByName(name) {
        const department = await departmentRepo.findByName(name)
        return department
    }
}


module.exports = new DepartmentService();