<div align="center">

# NestJS Auth Engine

**A modular authentication REST API, built with NestJS and TypeScript.**

Developed by **Naser Rasouli**

[![GitHub](https://img.shields.io/badge/GitHub-naserrasoulii-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/naserrasoulii)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Naser_Rasouli-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/naserrasouli/)

[![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=flat-square&logo=nestjs&logoColor=white)](https://nestjs.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=white)](https://supabase.com/)
[![Prisma](https://img.shields.io/badge/Prisma-Planned-2D3748?style=flat-square&logo=prisma&logoColor=white)](https://www.prisma.io/)

![Status](https://img.shields.io/badge/Status-In_Development-D97706?style=flat-square)
![Architecture](https://img.shields.io/badge/Architecture-Modular_Monolith-64748B?style=flat-square)

[Overview](#project-overview) · [Architecture](#architecture) · [Roadmap](#development-roadmap) · [API](#planned-rest-api) · [Getting Started](#getting-started) · [Security](#planned-security-approach)

</div>

---

> [!NOTE]
> **Current milestone: Phase 01 — Project Setup.** The project is in early development. Database provider configuration is in scope; database integration and authentication endpoints are still planned. This repository is not yet production-ready.

## Project Overview

NestJS Auth Engine aims to provide a reusable authentication backend for web, mobile, and other API clients. It is designed to demonstrate real-world authentication workflows and security-conscious coding practices rather than simply provide login and registration endpoints.

The project is backend-only and uses a modular monolith with a lightweight layered architecture. It does not require a frontend, distributed infrastructure, or an event-driven architecture.

### Engineering Focus

| API Design | Authentication | Backend Architecture |
| :--- | :--- | :--- |
| Versioned REST endpoints | Credentials and token lifecycle | Feature-based NestJS modules |
| Input validation and error contracts | Sessions, MFA and passwordless flows | Dependency injection and data-access boundaries |
| OpenAPI and automated API tests | Secure recovery and revocation | Typed configuration and transactional operations |

## Technology Stack

| Technology | Purpose | Status |
| --- | --- | --- |
| NestJS | Backend framework | Initial setup |
| TypeScript | Type-safe application development | Initial setup |
| NestJS Config | Environment configuration | Current phase |
| Joi | Environment variable validation | Current phase |
| PostgreSQL / Supabase | Persistent data storage | Connection configuration only |
| Prisma | Database access and migrations | Planned |
| Passport | Authentication strategies | Planned |
| Argon2id | Password hashing | Planned |
| JWT | Access tokens | Planned |
| Nodemailer | Transactional emails | Planned |
| Swagger / OpenAPI | REST API documentation | Planned |
| Jest / Supertest | Unit, integration, and API testing | Starter tooling / planned coverage |

## Architecture

The project follows a **Modular Monolith** architecture. Each feature is organized into a dedicated NestJS module with clearly defined responsibilities.

```mermaid
flowchart TD
    A[API Client] --> B[Controller / DTO / Guards]
    B --> C[Feature Service]
    C --> D[Repository]
    D --> E[Prisma Client]
    E --> F[(PostgreSQL)]
    E --> G[(Supabase PostgreSQL)]
    H[Typed Configuration] -.-> C
    H -.-> E
```

*Target architecture; the database hosting options are alternatives selected through configuration, not simultaneous database connections.*

Architectural principles:

- Feature-based module organization
- Separation of concerns and dependency injection
- Thin controllers and service-based business logic
- Repository pattern for data-access boundaries
- Typed configuration and startup validation
- Centralized error handling and request validation
- Explicit database transactions for sensitive operations
- Security-focused unit and end-to-end testing

### Planned Project Structure

```text
src/
├── modules/
│   ├── auth/
│   ├── users/
│   ├── credentials/
│   ├── tokens/
│   ├── sessions/
│   ├── verification/
│   ├── oauth/
│   ├── mfa/
│   ├── passkeys/
│   ├── security/
│   ├── audit/
│   └── mail/
├── config/
│   ├── enums/
│   │   └── database-provider.enum.ts
│   ├── app.config.ts
│   ├── database.config.ts
│   ├── env.validation.ts
│   └── config.module.ts
├── infrastructure/
│   └── database/
├── common/
│   ├── decorators/
│   ├── guards/
│   ├── filters/
│   ├── interceptors/
│   ├── interfaces/
│   └── exceptions/
├── app.module.ts
└── main.ts
```

Feature directories and database infrastructure will be introduced as their implementation progresses.

## Development Roadmap

**Current milestone — project foundation**

- [x] Initialize NestJS and TypeScript project structure
- [ ] Finalize typed environment configuration and provider selection (current change; verify locally)
- [ ] Integrate PostgreSQL and Prisma
- [ ] Add global request validation and exception handling
- [ ] Standardize API responses and versioning
- [ ] Configure Swagger / OpenAPI and verify the foundation


| Phase | Scope | Status |
| --- | --- | --- |
| 01 | Project setup, typed configuration, database integration, global validation, error handling, API versioning, Swagger | In progress |
| 02 | Database schema, users, credentials, repositories, migrations, seeds | Planned |
| 03 | Registration, login, password hashing, JWT strategy, guards, current user | Planned |
| 04 | Access and refresh tokens, rotation, reuse detection, session and device management, logout, signing-key rotation | Planned |
| 05 | Email verification, password recovery, password change, email delivery | Planned |
| 06 | Google and GitHub login, account linking and unlinking | Planned |
| 07 | TOTP multi-factor authentication, recovery codes, magic links, WebAuthn passkeys | Planned |
| 08 | Rate limiting, brute-force protection, security headers, suspicious-login detection, audit logs | Planned |
| 09 | Unit, integration, end-to-end and security tests, GitHub Actions, API documentation | Planned |

Tests and security considerations will be incorporated throughout development, not only in the final phases.

## Planned REST API

The following endpoints represent the intended API surface. They are subject to refinement during implementation and are not available in the initial setup.

<details>
<summary><strong>Authentication & Identity</strong></summary>

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| POST | `/api/v1/auth/register` | Register a user |
| POST | `/api/v1/auth/login` | Authenticate a user |
| POST | `/api/v1/auth/refresh` | Rotate refresh tokens |
| POST | `/api/v1/auth/logout` | End the current session |
| GET | `/api/v1/users/me` | Retrieve the current user |
| PATCH | `/api/v1/users/me` | Update the current user |
| DELETE | `/api/v1/users/me` | Delete the current account |

</details>

<details>
<summary><strong>Sessions</strong></summary>

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| GET | `/api/v1/sessions` | List active sessions |
| GET | `/api/v1/sessions/current` | Retrieve the current session |
| DELETE | `/api/v1/sessions/:id` | Revoke a session |
| DELETE | `/api/v1/sessions` | Revoke all user sessions |

</details>

<details>
<summary><strong>Verification & Recovery</strong></summary>

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| POST | `/api/v1/auth/verify-email` | Verify an email address |
| POST | `/api/v1/auth/resend-verification` | Request another verification email |
| POST | `/api/v1/auth/forgot-password` | Request password recovery |
| POST | `/api/v1/auth/reset-password` | Reset a password |
| POST | `/api/v1/auth/change-password` | Change a password |

</details>

<details>
<summary><strong>Social Login</strong></summary>

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| GET | `/api/v1/auth/google` | Start Google login |
| GET | `/api/v1/auth/google/callback` | Handle Google callback |
| GET | `/api/v1/auth/github` | Start GitHub login |
| GET | `/api/v1/auth/github/callback` | Handle GitHub callback |

</details>

<details>
<summary><strong>Multi-Factor Authentication</strong></summary>

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| POST | `/api/v1/mfa/setup` | Initialize MFA enrollment |
| POST | `/api/v1/mfa/enable` | Confirm MFA enrollment |
| POST | `/api/v1/mfa/verify` | Verify an MFA challenge |
| POST | `/api/v1/mfa/disable` | Disable MFA |
| POST | `/api/v1/mfa/recovery-codes/regenerate` | Regenerate recovery codes |

</details>

<details>
<summary><strong>Passwordless & Passkeys</strong></summary>

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| POST | `/api/v1/auth/magic-link/request` | Request a magic link |
| POST | `/api/v1/auth/magic-link/verify` | Redeem a magic link |
| POST | `/api/v1/passkeys/register/options` | Start passkey registration |
| POST | `/api/v1/passkeys/register/verify` | Complete passkey registration |
| POST | `/api/v1/passkeys/login/options` | Start passkey authentication |
| POST | `/api/v1/passkeys/login/verify` | Complete passkey authentication |
| GET | `/api/v1/passkeys` | List registered passkeys |
| DELETE | `/api/v1/passkeys/:id` | Remove a passkey |

</details>

## Getting Started

The commands below assume you have cloned or downloaded the repository and are in its root directory.

### Prerequisites

- Node.js (24 LTS recommended)
- npm
- A PostgreSQL instance or Supabase project for upcoming database integration

### Installation

```bash
npm install
cp .env.example .env
```

### Environment Configuration

Update `.env` with the appropriate values for your environment.

```dotenv
NODE_ENV=development
APP_NAME=nestjs-auth-engine
APP_PORT=3000
DATABASE_PROVIDER=postgres
DATABASE_URL=postgresql://USERNAME:PASSWORD@localhost:5432/auth_engine
```

| Variable | Description |
| --- | --- |
| `NODE_ENV` | Runtime environment: development, production, or test |
| `APP_NAME` | Application name |
| `APP_PORT` | HTTP listening port |
| `DATABASE_PROVIDER` | Database hosting option: `postgres` or `supabase` |
| `DATABASE_URL` | PostgreSQL connection string |

For Supabase, set `DATABASE_PROVIDER=supabase` and use the connection string supplied by your Supabase project. Both options use the PostgreSQL database engine; Prisma integration will share the same data-access layer. Supabase Auth is not part of this design.

<details>
<summary><strong>Example Supabase configuration</strong></summary>

```dotenv
DATABASE_PROVIDER=supabase
DATABASE_URL=postgresql://USERNAME:PASSWORD@HOST:5432/postgres?sslmode=require
```

Use the connection string provided by your own Supabase project.

</details>

> [!IMPORTANT]
> Actual database connectivity and migrations are not yet implemented. Never commit `.env` or real credentials.

### Run the Application

```bash
npm run start:dev
```

The default local address is `http://localhost:3000`.

### Development Commands

```bash
npm run build
npm run format
npm run lint
npm run test
npm run test:e2e
```

## Planned Security Approach

- Argon2id password hashing
- Short-lived JWT access tokens signed with RS256
- Opaque refresh tokens stored as hashes, with rotation and reuse detection
- Server-side session tracking and revocation
- Expiring, single-use verification and recovery tokens
- MFA and passkey support
- Rate limiting and brute-force protection
- Security audit logging without storing credentials or raw tokens

These are design goals, not a claim that the current repository is production-ready or security-audited. Initial in-memory rate limiting is intended for single-instance deployment only.

## Initial Scope and Non-goals

The initial version intentionally excludes frontend/UI, Redis, Docker, RBAC/ABAC, microservices, event-driven architecture, message queues, and CQRS. The focus is the REST API and its authentication implementation.

## Development Workflow

The project uses small, focused commits following the Conventional Commits format, such as `feat`, `fix`, `refactor`, `test`, `docs`, and `chore`.


---

<div align="center">

**NestJS Auth Engine** · Developed by Naser Rasouli

[GitHub](https://github.com/naserrasoulii) · [LinkedIn](https://www.linkedin.com/in/naserrasouli/)

</div>
