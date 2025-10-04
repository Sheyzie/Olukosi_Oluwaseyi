const Joi = require('joi')

const departmentReqquestValidator = Joi.object({
    name: Joi.string().required(),
});


module.exports = departmentReqquestValidator