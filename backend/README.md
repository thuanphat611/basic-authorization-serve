# Express + TypeScript + ESM + pnpm Setup Guide

## 1. Create the Project

```powershell
mkdir basic-authorization-server
cd basic-authorization-server

pnpm init
```

---

## 2. Install Dependencies

### Runtime Dependencies

```powershell
pnpm add express
```

### Development Dependencies

```powershell
pnpm add -D typescript tsx @types/node @types/express
```

---

## 3. Create the TypeScript Configuration

```powershell
pnpm exec tsc --init
```

Replace the generated `tsconfig.json` with:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "rootDir": "./src",
    "outDir": "./dist",
    "strict": true,
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "skipLibCheck": true,
    "sourceMap": true
  },
  "include": ["src"]
}
```

---

## 4. Configure package.json

Add the following fields:

```json
{
  "type": "module",
  "scripts": {
    "dev": "tsx watch src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js"
  }
}
```

---

## 5. Create the Source Directory

```powershell
mkdir src
```

Project structure:

```text
src/
└── index.ts
```

`src/index.ts`

```ts
import express from 'express';

const app = express();

const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Hello Express + TypeScript'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

---

## 6. Run the Development Server

```powershell
pnpm dev
```

Open:

```text
http://localhost:3000
```

---

# ESLint + Prettier

## 7. Install ESLint

```powershell
pnpm add -D eslint @eslint/js typescript-eslint prettier eslint-config-prettier
```

---

## 8. Create ESLint Configuration

Create `eslint.config.js`

```js
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-config-prettier';

export default [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  prettier
];
```

---

## 9. Add Utility Scripts

```json
{
  "scripts": {
    "dev": "tsx watch src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js",
    "lint": "eslint src",
    "lint:fix": "eslint src --fix",
    "format": "prettier . --write"
  }
}
```

---

## 10. Create a Prettier Configuration

`.prettierrc`

```json
{
  "semi": true,
  "singleQuote": true,
  "printWidth": 100
}
```

---

## 11. Run ESLint

```powershell
pnpm lint
```

---

## 12. Format the Codebase

```powershell
pnpm format
```

---

# Environment Variables

## 13. Install dotenv

```powershell
pnpm add dotenv
```

---

## 14. Create a .env File

```env
PORT=3000
```

---

## 15. Load Environment Variables

```ts
import dotenv from 'dotenv';
import express from 'express';

dotenv.config();

const app = express();

const PORT = Number(process.env.PORT) || 3000;
```

---

# Git

## 16. Create .gitignore

```gitignore
node_modules
dist
.env
```

---

## 17. Initialize Git

```powershell
git init
```

---

# Husky + lint-staged (Optional)

## 18. Install

```powershell
pnpm add -D husky lint-staged
```

---

## 19. Initialize Husky

```powershell
pnpm exec husky init
```

---

## 20. Configure lint-staged

In `package.json`:

```json
{
  "lint-staged": {
    "*.{ts,js,mjs,cjs}": [
      "eslint --fix",
      "prettier --write"
    ]
  }
}
```

---

## 21. Configure the Pre-commit Hook

`.husky/pre-commit`

```sh
pnpm exec lint-staged
```

---

# Final Project Structure

```text
basic-authorization-server/
│
├── src/
│   ├── index.ts
│   ├── routes/
│   ├── controllers/
│   ├── services/
│   ├── middlewares/
│   ├── utils/
│   └── types/
│
├── .husky/
│   └── pre-commit
│
├── .env
├── .gitignore
├── .prettierrc
├── eslint.config.js
├── package.json
├── pnpm-lock.yaml
└── tsconfig.json
```

## Useful Packages for API Servers

```powershell
pnpm add cors helmet morgan
pnpm add -D @types/cors @types/morgan
```
