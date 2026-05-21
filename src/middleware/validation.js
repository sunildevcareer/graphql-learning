const Joi = require('joi');

const employeeSchema = Joi.object({
  employeeCode: Joi.string().required(),
  firstName: Joi.string().required(),
  email: Joi.string().email().required(),
  employeeStatus: Joi.string().required(),
  location: Joi.string().optional(),
  contact: Joi.string().optional(),
  createdBy: Joi.number().optional(),
});

const userSchema = Joi.object({
  employeeId: Joi.number().required(),
  userName: Joi.string().required(),
  password: Joi.string().min(6).required(),
  createdBy: Joi.number().optional(),
});

const validateInput = (schema) => {
  return (input) => {
    const { error, value } = schema.validate(input);
    if (error) {
      throw new Error(`Validation error: ${error.details[0].message}`);
    }
    return value;
  };
};

module.exports = {
  validateEmployee: validateInput(employeeSchema),
  validateUser: validateInput(userSchema),
};