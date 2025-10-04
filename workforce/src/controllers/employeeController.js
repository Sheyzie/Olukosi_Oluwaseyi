const employeeService = require('../services/employeeService')
const departmentService = require('../services/departmentService')
const employeeReqquestValidator = require('../validator/employeeRequestValidator')


exports.create = async (req, res, next) => {
    // Validate request body
    const { error, value } = employeeReqquestValidator.validate(req.body);

    if (error) 
        return res.fail(error.details[0].message, 400);
    

    const { name, email, departmentId } = value;

    try {
        const department = await departmentService.getDepartmentById(departmentId)

        if (!department)
            res.fail('Department not found', 404)

        const employee = await employeeService.createEmployee({ name, email, departmentId });
        return res.success(employee, 201);
    } 
    catch (error) { 
        next(error); 
    }
};
