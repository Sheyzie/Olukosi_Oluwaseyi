const leaveService = require('../services/LeaveService');
const employeeService = require('../services/employeeService')
const leaveReqquestValidator = require('../validator/leaveRequestValidator')


exports.create = async (req, res, next) => {
    // Validate request body
    const { error, value } = leaveReqquestValidator.validate(req.body);

    if (error) 
        return res.fail(error.details[0].message, 400);
    

    const { employeeId, startDate, endDate } = value;

    try {
        const employee = await employeeService.getEmployeeById(employeeId)

        if (!employee)
            return res.fail('Employee does not exist', 404)

        const leave = await leaveService.createLeave({employeeId, startDate, endDate});
        return res.success(leave, 201);
    } 
    catch (error) { 
        next(error); 
    }
};
