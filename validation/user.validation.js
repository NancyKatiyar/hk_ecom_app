const Joi = require("joi");

const userSchema = Joi.object({
  name: Joi.string()
    .required()
    .messages({
      'any.required': "Name is required",
      'string.empty': "Name cannot be empty"
    }),

  email: Joi.string()
    .email()
    .required()
    .messages({
      'any.required': "Email is required",
      'string.email': "Email must be valid"
    }),

  phoneNumber: Joi.number()
    .required()
    .messages({
      'any.required': "Phone Number is required",
      'number.base': "Phone Number must be a number"
    }),

  address: Joi.string()
    .required()
    .messages({
      'any.required': "Address is required for successful delivery",
      'string.empty': "Address cannot be empty"
    }),

  password: Joi.string()
    .required()
    .messages({
      'any.required': "Password is required",
    }),
});

const loginSchema = Joi.object({
   email: Joi.string()
    .email()
    .required()
    .messages({
      'any.required': "Email is required",
      'string.email': "Email And Password Must Be Required"
    }),

    password: Joi.string()
    .required()
    .messages({
      'any.required': "Email And Password Must Be Required",
    }),
})

module.exports = { userSchema,loginSchema };
