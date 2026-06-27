import nodemailer from 'nodemailer';

import envConfig from './env.config.js';

const transporter = nodemailer.createTransport({
  host: envConfig.smtp.host,
  port: envConfig.smtp.port,
  secure: false,
  auth: {
    user: envConfig.smtp.user,
    pass: envConfig.smtp.password,
  },
});

export default transporter;
