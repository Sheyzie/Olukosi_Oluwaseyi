const departmentService = require('../services/departmentService')
const departmentReqquestValidator = require('../validator/departmentReqquestValidator')


exports.create = async (req, res, next) => {
    // Validate request body
    const { error, value } = departmentReqquestValidator.validate(req.body);

    if (error) 
        return res.fail(error.details[0].message, 400);
    

    const { name } = value;

    try {
        let department = await departmentService.getDepartmentByName(name)

        if (department)
            res.fail('Department already exists', 409)

        department = await departmentService.createDepartment({ name });
        return res.success(department, 201);
    } 
    catch (error) { 
        next(error); 
    }
};

exports.getEmployees = async (req, res, next) => {
    const departmentId = req.params.id
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 10
    const offset = (page - 1) * limit;

    try {
        let department = await departmentService.getDepartmentById(departmentId, true, limit, offset)

        if (!department || department.length >! 0)
            res.fail('Department does not exist', 404)

        return res.success(department);
    } 
    catch (error) { 
        next(error); 
    }
}