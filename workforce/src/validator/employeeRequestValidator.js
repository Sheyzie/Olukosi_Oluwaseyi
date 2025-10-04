const Joi = require('joi')

const employeeReqquestValidator = Joi.object({
    name: Joi.string().required(),
    email: Joi.string().required(),
    departmentId: Joi.number().required()
});


module.exports = employeeReqquestValidator