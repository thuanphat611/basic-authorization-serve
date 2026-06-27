import Joi from 'joi';

const registerSchema = Joi.object({
  email: Joi.string().email().trim().required(),

  username: Joi.string()
    .trim()
    .min(3)
    .max(30)
    .pattern(/^[a-zA-Z0-9_]+$/)
    .required(),

  password: Joi.string().min(8).max(100).required(),
});

const authValidator = {
  registerSchema,
};

export default authValidator;
