# Backend – CoHabit

This repository contains the official **backend architecture** for CoHabit, built with **Express** and **TypeScript**.

Its purpose is to provide a solid and scalable base aligned with modern backend development standards.

---

## 🚀 Purpose

1. Serve as a **production-ready foundation** for CoHabit.
2. Allow rapid integration of new features without breaking the architectural structure.
3. Provide a clean separation of responsibilities across each system layer.

---

## 🏗️ Architecture

The backend follows a **hexagonal architecture**, meaning:

- **Communication Layer**: routes, middlewares, controllers.
- **Business Logic Layer**: domain entities, services, rules, validations.
- **Persistence Layer**: repository interfaces, adapters, and database implementations.

This separation allows each part of the system to evolve independently while keeping the business logic isolated from infrastructure concerns.

---

## ⚙️ Design Principles

- **Dependency Inversion**: high-level layers depend on abstractions instead of concrete implementations.
- **Dependency Injection**: services and adapters are injected, greatly improving testability and flexibility.
- **Future Extensibility**: although currently based on **Express + TypeScript**, the architecture supports future expansion to other frameworks or service styles.

---

## 📦 Core Dependencies

### Production Dependencies

```json
"dependencies": {
  "express": "^4.21.2",
  "express-async-errors": "^3.1.1",
  "lodash.clonedeep": "^4.5.0",
  "morgan": "^1.10.0",
  "swagger-jsdoc": "^6.2.8",
  "swagger-ui-express": "^5.0.1"
}
```

### Development Dependencies

```json
"devDependencies": {
  "@eslint/js": "^9.26.0",
  "@types/express": "^5.0.1",
  "@types/morgan": "^1.9.9",
  "@types/node": "^22.13.4",
  "@types/supertest": "^6.0.3",
  "@types/swagger-ui-express": "^4.1.8",
  "eslint": "^9.20.1",
  "globals": "^16.0.0",
  "nock": "^14.0.4",
  "nodemon": "^3.1.10",
  "supertest": "^7.0.0",
  "ts-node": "^10.9.2",
  "typescript": "^5.7.3",
  "typescript-eslint": "^8.24.1",
  "vitest": "^4.0.3"
}
```

### Scripts

```json
"scripts": {
  "typecheck": "tsc --noEmit",
  "start": "nodemon -e 'ts yml' --exec 'node --loader ts-node/esm --enable-source-maps src/index.ts' tsc --noEmit",
  "lint": "eslint",
  "test": "vitest"
}
```

- typecheck: checks TypeScript types without generating files.
- start: runs the server in development mode with nodemon and ts-node.
- lint: runs ESLint to check code style.
- test: runs unit tests using Vitest.

### 🌱 Development Workflow

To maintain code consistency and quality:
- All improvements or new features must be implemented in new branches.
- Daily development is integrated into a branch parallel to master called development.
- All integrations are done via Pull Requests, reviewed and discussed before merging.
- Keep continuous communication about any significant changes.

### 🏢 About CoHabit

CoHabit is a platform designed to improve shared living through organization, transparency, and smart coordination. This backend serves as the foundation for managing households, members, tasks, expenses, shared resources, and all core features that enable healthier and more efficient co-living experiences.

![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=%2361DAFB)
![Yarn](https://img.shields.io/badge/yarn-%232C8EBB.svg?style=for-the-badge&logo=yarn&logoColor=white)
