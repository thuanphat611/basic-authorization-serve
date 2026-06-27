import { emailTransporter } from '@config/index.js';
import envConfig from '../config/env.config.js';

const sendPasswordResetEmail = async (email: string, token: string) => {
  const url = `${envConfig.frontend.url}/reset-password?token=${token}`;

  await emailTransporter.sendMail({
    from: envConfig.mail.from,
    to: email,
    subject: 'Reset your password',

    html: `
        <h2>Password Reset</h2>

        <p>You requested a password reset.</p>

        <p>
            <a href="${url}">
                Reset Password
            </a>
        </p>

        <p>This link expires in 15 minutes.</p>
    `,
  });
};

export default {
  sendPasswordResetEmail,
};
