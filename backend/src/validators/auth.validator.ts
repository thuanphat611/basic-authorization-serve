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

const loginSchema = Joi.object({
  email: Joi.string().email().trim().required(),

  password: Joi.string().required(),
});

const refreshSchema = Joi.object({
  refreshToken: Joi.string().required(),
});

const authValidator = {
  registerSchema,
  loginSchema,
  refreshSchema,
};

export default authValidator;
