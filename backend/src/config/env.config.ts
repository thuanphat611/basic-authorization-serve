import dotenv from 'dotenv';
import Joi from 'joi';

dotenv.config();

const schema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),

  PORT: Joi.number().port().default(3000),

  CORS_ORIGINS: Joi.string().required(),
  CORS_MAX_AGE: Joi.number().default(86400),

  DATABASE_URL: Joi.string().required(),

  ACCESS_TOKEN_SECRET: Joi.string().required(),
  ACCESS_TOKEN_EXPIRES_IN: Joi.number().required(),
  REFRESH_TOKEN_SECRET: Joi.string().required(),
  REFRESH_TOKEN_EXPIRES_IN: Joi.number().required(),

  SMTP_HOST: Joi.string().hostname().required(),
  SMTP_PORT: Joi.number().port().required(),
  SMTP_USER: Joi.string().required(),
  SMTP_PASSWORD: Joi.string().required(),

  MAIL_FROM: Joi.string().email().required(),

  FRONTEND_URL: Joi.string()
    .uri({
      scheme: ['http', 'https'],
    })
    .required(),

  PASSWORD_RESET_EXPIRES_IN: Joi.number().positive().default(900),
}).unknown();

const { value: validatedEnv, error } = schema
  .prefs({
    errors: {
      label: 'key',
    },
  })
  .validate(process.env, {
    abortEarly: false,
    stripUnknown: true,
    convert: true,
  });

if (error) {
  throw new Error(
    [
      'Environment validation failed:',
      ...error.details.map((detail: { message: string }) => `  • ${detail.message}`),
    ].join('\n'),
  );
}

const envConfig = Object.freeze({
  nodeEnv: validatedEnv.NODE_ENV as 'development' | 'production' | 'test',

  port: validatedEnv.PORT as number,

  cors: {
    allowedOrigins: validatedEnv.CORS_ORIGINS.split(',').map((origin: string) =>
      origin.trim(),
    ) as string[],
    maxAge: validatedEnv.CORS_MAX_AGE as number,
  },

  database: {
    url: validatedEnv.DATABASE_URL as string,
  },

  jwt: {
    accessTokenSecret: validatedEnv.ACCESS_TOKEN_SECRET as string,
    accessTokenExpiresIn: validatedEnv.ACCESS_TOKEN_EXPIRES_IN as number,
    refreshTokenSecret: validatedEnv.REFRESH_TOKEN_SECRET as string,
    refreshTokenExpiresIn: validatedEnv.REFRESH_TOKEN_EXPIRES_IN as number,
  },

  smtp: {
    host: validatedEnv.SMTP_HOST as string,
    port: validatedEnv.SMTP_PORT as number,
    user: validatedEnv.SMTP_USER as string,
    password: validatedEnv.SMTP_PASSWORD as string,
  },

  mail: {
    from: validatedEnv.MAIL_FROM as string,
  },

  frontend: {
    url: validatedEnv.FRONTEND_URL as string,
  },

  passwordResetExpiresIn: validatedEnv.PASSWORD_RESET_EXPIRES_IN as number,
});

export default envConfig;
