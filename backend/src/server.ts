import app from './app.js';

import { envConfig } from './config/index.js';

app.listen(envConfig.port, () => {
  console.log(`Server running on port ${envConfig.port}`);
});
