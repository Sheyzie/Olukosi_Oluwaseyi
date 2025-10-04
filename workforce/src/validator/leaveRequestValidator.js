const Joi = require('joi')

const leaveReqquestValidator = Joi.object({
    employeeId: Joi.number().required(),
    startDate: Joi.date().iso().required(),
    endDate: Joi.date().iso().required()
        .min(Joi.ref('startDate'))
        .messages({
            'date.min': '"endDate" must be the same or after "startDate"'
        })
});


module.exports = leaveReqquestValidator