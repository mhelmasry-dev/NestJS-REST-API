import * as Joi from 'joi';

export const singup = {
  body: Joi.object({
    username: Joi.string().min(6).max(25).required(),
    email: Joi.string().email().required(),
    password: Joi.string()
      .min(8) 
      .max(30) 
      .required() 
      .messages({
        'string.min': 'Password must be at least 8 characters long', 
        'string.max': 'Password cannot exceed 30 characters', 
        'string.pattern.base':
          'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character', // Message for failing the pattern check
        'any.required': 'Password is required', 
      }),
  }).required(),
};
