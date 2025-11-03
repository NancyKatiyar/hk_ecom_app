const Joi = require('joi')

const catogeryValidation = Joi.object({
catogery_name:Joi.string().required().messages({
      'any.required': "Catogery name is required",
      'string.empty': "Catogery name cannot be empty"
    }),
})

module.exports = {catogeryValidation}