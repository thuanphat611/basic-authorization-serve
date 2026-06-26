import dotenv from 'dotenv';
import Joi from 'joi';

dotenv.config();

const schema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),

  PORT: Joi.number().port().default(3000),

  CLIENT_URL: Joi.string().uri().required(),

  DB_HOST: Joi.string().required(),
  DB_PORT: Joi.number().port().required().default(5432),
  DB_NAME: Joi.string().required(),
  DB_USER: Joi.string().required(),
  DB_PASSWORD: Joi.string().required(),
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

  clientUrl: validatedEnv.CLIENT_URL as string,

  database: {
    host: validatedEnv.DB_HOST as string,
    port: validatedEnv.DB_PORT as number,
    name: validatedEnv.DB_NAME as string,
    user: validatedEnv.DB_USER as string,
    password: validatedEnv.DB_PASSWORD as string,
  },
});

export default envConfig;
