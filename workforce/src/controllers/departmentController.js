const departmentService = require('../services/departmentService')
const departmentReqquestValidator = require('../validator/departmentRequestValidator')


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