import type { CorsOptions } from 'cors';

import envConfig from '@config/env.config.js';

const corsConfig: CorsOptions = {
  origin(origin, callback) {
    if (!origin) {
      return callback(null, true);
    }

    if (envConfig.cors.allowedOrigins.includes(origin as string)) {
      return callback(null, true);
    }

    callback(new Error(`CORS: Origin '${origin}' is not allowed.`));
  },

  credentials: true,
  maxAge: envConfig.cors.maxAge,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
};

export default corsConfig;
