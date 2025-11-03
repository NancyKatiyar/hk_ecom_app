const Joi = require('joi')

const cartValidation = Joi.object({
    quantity:Joi.number().required().messages({
    'any.required': "Quantity is required",
    'string.empty': "Quantity is required"  
    })
})

module.exports = {cartValidation}