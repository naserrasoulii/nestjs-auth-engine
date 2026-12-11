# NestJS Auth Engine

A modular, security-oriented authentication and identity management REST API built with NestJS, TypeScript, Prisma ORM, and PostgreSQL.

The project explores the complete authentication lifecycle: local credentials, access tokens, session management, email verification, account recovery, OAuth, advanced authentication, and security hardening. It is developed incrementally, with clear module boundaries, type-safe database access, explicit transactions, and a consistent API contract.

> **Development status:** Phase 3 — Core Authentication is in progress. The project foundation and database/user modules are complete in the development roadmap. Registration and JWT generation have been implemented; the login implementation is at the local verification milestone. JWT request authentication and protected profile endpoints are next. This is not yet a production-ready authentication service.

## Table of Contents

- [Project Goals](#project-goals)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Database Design](#database-design)
- [Authentication Design](#authentication-design)
- [API Reference](#api-reference)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Database Management](#database-management)
- [Development Seeding](#development-seeding)
- [Code Quality and Verification](#code-quality-and-verification)
- [Security](#security)
- [Development Roadmap](#development-roadmap)
- [Design Decisions and Limitations](#design-decisions-and-limitations)
- [Author](#author)

## Project Goals

- Build a reusable authentication backend with a well-defined REST API.
- Separate user identity from authentication credentials and providers.
- Protect credentials using Argon2id and enforce database integrity constraints.
- Support atomic registration, consistent input validation, and predictable error responses.
- Extend the system gradually without introducing unnecessary distributed-system complexity.
- Document architecture, security trade-offs, and the development lifecycle as part of a backend engineering portfolio.

## Technology Stack

| Technology | Purpose |
| --- | --- |
| Node.js 24 | Runtime |
| TypeScript | Strict, type-safe application development |
| NestJS 11 | Modular application framework and dependency injection |
| Prisma ORM 7 | Type-safe database client, schema, and migrations |
| PostgreSQL | Relational database |
| Supabase (optional) | Hosted PostgreSQL; not Supabase Auth |
| `@prisma/adapter-pg`, `pg` | PostgreSQL driver adapter |
| Argon2id (`argon2`) | Password hashing and verification |
| `@nestjs/jwt` | JWT signing and verification configuration |
| Passport, `passport-jwt` | JWT authentication integration; strategy pending |
| `class-validator` | DTO and custom validation |
| `class-transformer` | Input transformation and normalization |
| `@nestjs/config`, Joi | Typed configuration and environment validation |
| Swagger / OpenAPI | Interactive API documentation |
| NestJS Terminus | Health, liveness, and readiness checks |
| ESLint, Prettier | Static analysis and formatting |
| npm | Package management and scripts |

## Architecture

The project uses a **Modular Monolith** with a layered architecture. Each feature module owns its application logic and persistence operations. Modules communicate through exported services rather than reaching into each other's repositories.

```mermaid
flowchart TD
    Client[REST API Client] --> Controllers[Controllers]
    Controllers --> Auth[Auth Service]
    Controllers --> Health[Health Module]
    Auth --> Users[Users Service]
    Auth --> Accounts[Accounts Service]
    Auth --> Tokens[Token Service]
    Auth --> Transactions[Transaction Service]
    Users --> UR[Users Repository]
    Accounts --> AR[Accounts Repository]
    Accounts --> Passwords[Password Service / Argon2id]
    Tokens --> JWT[JwtService]
    UR --> Prisma[Prisma Service]
    AR --> Prisma
    Transactions --> Prisma
    Health --> Prisma
    Prisma --> DB[(PostgreSQL)]
```

### Layer responsibilities

| Layer | Responsibility |
| --- | --- |
| Controller | HTTP endpoints, request DTOs, response contracts, OpenAPI documentation |
| DTO / validation pipe | Runtime input validation, normalization, rejection of unknown fields |
| Service | Business rules and coordination of application operations |
| Policy | Reusable authentication eligibility rules |
| Repository | Database queries and persistence-specific error mapping |
| Infrastructure | Prisma client lifecycle, transactions, error utilities |
| Mapper | Explicit selection of fields exposed in public responses |
| Database | Referential integrity, uniqueness, required fields, and check constraints |

### Module boundaries

- **Users:** user identity, profile fields, lifecycle status, and email verification state.
- **Accounts:** local credentials, authentication provider identity, password hashing and verification.
- **Auth:** registration, login, access-token issuance, and authentication orchestration. No dedicated repository is needed at this stage.
- **Health:** application liveness and database readiness checks.
- **Database infrastructure:** shared Prisma service, transaction service, and database error helpers.
- **Seed:** independent NestJS application context for development data; no HTTP server and no automatic execution at application startup.

Cross-module registration uses an explicit Prisma transaction client. Password hashing takes place before the transaction opens, avoiding unnecessary database connection occupancy.

## Project Structure

The following tree highlights the main files and folders through the current development milestone. Generated Prisma files are not tracked in Git.

```text
.
├── prisma/
│   ├── migrations/
│   ├── models/
│   │   ├── user.prisma
│   │   └── account.prisma
│   └── schema.prisma
├── src/
│   ├── common/
│   │   ├── constants/
│   │   ├── decorators/
│   │   ├── dto/
│   │   ├── filters/
│   │   ├── interceptors/
│   │   ├── interfaces/
│   │   ├── pipes/
│   │   ├── types/
│   │   ├── utils/
│   │   └── validators/
│   ├── config/
│   │   ├── app.config.ts
│   │   ├── auth.config.ts
│   │   ├── database.config.ts
│   │   └── config.module.ts
│   ├── database-seed/
│   │   ├── data/
│   │   ├── seeders/
│   │   ├── seed.module.ts
│   │   └── seed.ts
│   ├── generated/prisma/          # Generated locally
│   ├── infrastructure/database/
│   │   ├── enums/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── database.module.ts
│   │   └── prisma.service.ts
│   ├── modules/
│   │   ├── accounts/
│   │   │   ├── errors/
│   │   │   ├── interfaces/
│   │   │   ├── repositories/
│   │   │   ├── services/password.service.ts
│   │   │   ├── accounts.module.ts
│   │   │   └── accounts.service.ts
│   │   ├── auth/
│   │   │   ├── dto/
│   │   │   ├── enums/
│   │   │   ├── interfaces/
│   │   │   ├── mappers/
│   │   │   ├── policies/
│   │   │   ├── services/token.service.ts
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.module.ts
│   │   │   └── auth.service.ts
│   │   ├── health/
│   │   └── users/
│   │       ├── dto/
│   │       ├── errors/
│   │       ├── interfaces/
│   │       ├── repositories/
│   │       ├── users.module.ts
│   │       └── users.service.ts
│   ├── app.module.ts
│   └── main.ts
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

Path aliases include `@common/*`, `@config/*`, `@modules/*`, `@infrastructure/*`, and `@generated/*`.

## Database Design

User identity and authentication credentials are stored separately. A user can own multiple provider accounts, with at most one account per provider.

```mermaid
erDiagram
    USER ||--o{ ACCOUNT : owns
    USER {
        uuid id PK
        string email UK
        string firstName
        string lastName
        string status
        datetime emailVerifiedAt
        datetime createdAt
        datetime updatedAt
    }
    ACCOUNT {
        uuid id PK
        uuid userId FK
        string provider
        string providerAccountId
        string passwordHash
        datetime createdAt
        datetime updatedAt
    }
```

### User

| Field | Description |
| --- | --- |
| `id` | UUID primary key |
| `email` | Required, unique, normalized email (maximum 254 characters) |
| `firstName` | Required given name (maximum 100 characters) |
| `lastName` | Required family name (maximum 100 characters) |
| `status` | User lifecycle status; defaults to `PENDING_VERIFICATION` |
| `emailVerifiedAt` | Nullable verification timestamp |
| `createdAt`, `updatedAt` | Record timestamps |
| `accounts` | Related authentication accounts |

### Account

| Field | Description |
| --- | --- |
| `id` | UUID primary key |
| `userId` | Foreign key referencing the user |
| `provider` | `LOCAL`, `GOOGLE`, or `GITHUB` |
| `providerAccountId` | Stable provider identity; the user UUID for `LOCAL` |
| `passwordHash` | Argon2id encoded hash for local accounts; null for external providers |
| `createdAt`, `updatedAt` | Record timestamps |

The database enforces unique email addresses, unique `(provider, providerAccountId)` pairs, unique `(userId, provider)` pairs, and foreign-key integrity. The initial migration also defines a provider/password check constraint and enables Row Level Security on both tables. Physical user deletion cascades to associated accounts; a public deletion workflow is not implemented.

### User lifecycle

| Status | Meaning | Normal authentication |
| --- | --- | --- |
| `PENDING_VERIFICATION` | Registered but awaiting email verification | Denied |
| `ACTIVE` | Active account | Allowed only with a verified email |
| `INACTIVE` | Inactive account | Denied |
| `SUSPENDED` | Suspended account | Denied |
| `BANNED` | Banned account | Denied |
| `PENDING_DELETION` | Account marked for deletion | Denied |
| `DELETED` | Account marked as deleted | Denied |

Email verification can atomically set `emailVerifiedAt` and activate an eligible user. Repeated verification does not overwrite the existing timestamp. Dedicated suspension, ban, deactivation, restoration, and deletion workflows are intentionally out of scope for the current version. Status history and scheduled deletion are not implemented.

## Authentication Design

### Registration

```mermaid
flowchart TD
    A[Register request] --> B[Validate and normalize DTO]
    B --> C[Hash password with Argon2id]
    C --> D[Begin database transaction]
    D --> E[Create user]
    E --> F[Create LOCAL account]
    F --> G[Commit]
    G --> H[Map public user response]
    E -. Database error .-> R[Rollback]
    F -. Database error .-> R
```

- Email, first name, last name, and password are required.
- The database unique constraint prevents duplicate-email races.
- User and account creation are atomic; an account insertion failure rolls back the user insertion.
- A new user starts in `PENDING_VERIFICATION`.
- No access token is issued at registration.
- Email delivery and public verification endpoints are planned for Phase 5.

### Password policy

| Rule | Current design |
| --- | --- |
| Minimum new password length | 15 Unicode code points |
| Maximum password length | 128 Unicode code points |
| Whitespace-only passwords | Rejected for new passwords |
| Spaces and Unicode | Supported |
| Mandatory uppercase, numbers, symbols | None |
| Trimming or normalization | None; preserve the supplied password |
| Login minimum | No new-password minimum enforced; non-empty input required |

A shared constant, utility, and custom validator define the creation policy. The development seed uses the same policy. Common/breached password checks and further hardening remain planned.

### Credential storage

| Argon2id parameter | Initial value |
| --- | --- |
| Memory cost | 65,536 KiB (64 MiB) |
| Time cost | 3 |
| Parallelism | 1 |
| Hash length | 32 bytes |
| Salt | Random, generated by the library per hash |

Parameters are initial development choices and should be benchmarked against the deployment hardware and expected concurrency before production use.

### Login

The login implementation uses normalized email lookup, password verification, a shared eligibility policy, and JWT issuance.

```mermaid
flowchart TD
    A[Login request] --> B[Validate DTO]
    B --> C[Find user by email]
    C --> D[Verify real hash or dummy hash]
    D --> E{Valid credentials and eligible user?}
    E -->|Yes| F[Generate access token]
    E -->|No| G[401 Unauthorized]
    F --> H[Return token and safe user profile]
```

The eligibility policy requires both `ACTIVE` status and a non-null `emailVerifiedAt`. A dummy Argon2id hash is generated at application startup for unknown users or users without local credentials. This reduces, but does not eliminate, timing-based account discovery. All credential and eligibility failures return the same generic unauthorized response. Local execution and behavior verification are the current milestone.

### Access tokens

| Setting | Value |
| --- | --- |
| Format | Signed JWT |
| Signing algorithm | HS256 |
| Default lifetime | 900 seconds (15 minutes) |
| Transport | `Authorization: Bearer <token>` |
| Issuer | Configurable; default `nestjs-auth-engine` |
| Audience | Configurable; default `nestjs-auth-api` |
| Signing secret | 32 random bytes represented as 64 hexadecimal characters |

Payload claims:

| Claim | Purpose |
| --- | --- |
| `sub` | User UUID |
| `type` | `access` token discriminator |
| `jti` | Unique token UUID |
| `iat`, `exp` | Issued-at and expiration timestamps |
| `iss`, `aud` | Issuer and intended audience |

Tokens do not contain passwords, password hashes, profile names, or email addresses. JWT payloads are readable; signing provides integrity, not confidentiality. A unique `jti` does not itself revoke a token. The next steps add Passport JWT strategy, runtime claim validation, a database-backed eligibility check, and a global authentication guard. Refresh tokens, session persistence, revocation, and key rotation belong to Phase 4.

## API Reference

Default local base URL: `http://localhost:3000/api/v1` (adjust for `APP_PORT`).

Development-only documentation: [Swagger UI](http://localhost:3000/api/docs) and [OpenAPI JSON](http://localhost:3000/api/docs-json).

| Method | Path | Access / milestone | Description |
| --- | --- | --- | --- |
| GET | `/health` | Public | Aggregate health check |
| GET | `/health/live` | Public | Application liveness |
| GET | `/health/ready` | Public | Database readiness |
| POST | `/auth/register` | Public | Register a local user |
| POST | `/auth/login` | Public; local verification milestone | Authenticate and issue access token |
| GET | `/users/me` | Planned, protected | Retrieve current user profile |
| PATCH | `/users/me` | Planned, protected | Update first and last names |

The global authentication guard is not active yet. Protected endpoints must not be added without completing the guard and explicit public-route configuration.

### Register

```http
POST /api/v1/auth/register
Content-Type: application/json
```

```json
{
  "email": "new-user@naserrasouli.ir",
  "firstName": "Naser",
  "lastName": "Rasouli",
  "password": "example long passphrase"
}
```

Expected status: `201 Created`. The response contains a safe user object and no access token. Duplicate email currently returns `409 Conflict`; invalid input returns `400 Bad Request`.

### Login

```http
POST /api/v1/auth/login
Content-Type: application/json
```

```json
{
  "email": "active@naserrasouli.ir",
  "password": "YOUR_SEED_PASSWORD"
}
```

Replace `YOUR_SEED_PASSWORD` locally with the development seed password. Do not commit credentials or tokens. The expected successful response is `200 OK`, with an access token, token type, expiration in seconds, and a safe user object. Invalid credentials or an ineligible account return `401 Unauthorized` with the same generic message.

### Response contract

Successful JSON responses use a shared envelope implemented by the global response interceptor. Example (illustrative values):

```json
{
  "status": true,
  "statusCode": 200,
  "messages": ["Login successful"],
  "data": {
    "accessToken": "<SIGNED_JWT>",
    "tokenType": "Bearer",
    "expiresIn": 900,
    "user": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "email": "active@naserrasouli.ir",
      "firstName": "Naser",
      "lastName": "Rasouli",
      "status": "ACTIVE",
      "emailVerifiedAt": "2026-01-01T12:00:00.000Z",
      "createdAt": "2026-01-01T12:00:00.000Z",
      "updatedAt": "2026-01-01T12:00:00.000Z"
    }
  },
  "timestamp": "2026-01-01T12:00:00.000Z",
  "path": "/api/v1/auth/login"
}
```

Errors use the global exception filter:

```json
{
  "status": false,
  "statusCode": 401,
  "messages": ["Invalid email or password"],
  "timestamp": "2026-01-01T12:00:00.000Z",
  "path": "/api/v1/auth/login"
}
```

`messages` is always an array. Server errors return generic messages rather than internal database details. No-content and redirect responses are excluded from normal response wrapping.

## Getting Started

### Prerequisites

- Node.js 24 and npm
- A dedicated PostgreSQL development database, either local or hosted on Supabase
- OpenSSL or Node.js for generating a cryptographically random JWT signing secret

### Installation

From the cloned repository root:

```bash
npm ci
cp .env.example .env
```

Generate a JWT secret:

```bash
openssl rand -hex 32
```

Alternatively:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Store the output in `.env`, configure the database URL, and run:

```bash
npm run db:validate
npm run db:deploy
npm run db:generate
npm run start:dev
```

For a production-style local build:

```bash
npm run build
npm run start:prod
```

The production build command is not a declaration that all authentication security features are complete. Keep the current service in a development environment until the relevant security milestones are satisfied.

## Environment Variables

Example configuration (replace all placeholders with local values):

```dotenv
NODE_ENV=development
APP_NAME=nestjs-auth-engine
APP_PORT=3000

DATABASE_PROVIDER=postgres
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE

JWT_ACCESS_SECRET=
JWT_ACCESS_EXPIRES_IN=900
JWT_ISSUER=nestjs-auth-engine
JWT_AUDIENCE=nestjs-auth-api

SEED_ENABLED=false
SEED_PASSWORD=
```

| Variable | Description |
| --- | --- |
| `NODE_ENV` | Application environment; seeding requires `development` |
| `APP_NAME` | Application name |
| `APP_PORT` | HTTP port |
| `DATABASE_PROVIDER` | `postgres` or `supabase` |
| `DATABASE_URL` | PostgreSQL connection URI |
| `JWT_ACCESS_SECRET` | Required 64-character hexadecimal signing secret |
| `JWT_ACCESS_EXPIRES_IN` | Lifetime in seconds; validated between 60 and 3600 |
| `JWT_ISSUER` | Expected token issuer |
| `JWT_AUDIENCE` | Expected token audience |
| `SEED_ENABLED` | Explicit opt-in for development seeding |
| `SEED_PASSWORD` | Private password satisfying the shared creation policy |

The configuration module validates required application and JWT settings with Joi. The seed entry point separately validates seed-specific settings. Never commit `.env`, actual connection strings, private keys, passwords, or JWTs. Only placeholder configuration belongs in `.env.example`.

For Supabase, use a PostgreSQL connection appropriate to the operation, such as a direct connection or session pooler for migrations when supported by your network. Supabase Auth is not used.

## Database Management

| Command | Description |
| --- | --- |
| `npm run db:validate` | Validate Prisma schema |
| `npm run db:generate` | Generate Prisma Client |
| `npm run db:migrate` | Create/apply development migrations using Prisma Migrate |
| `npm run db:deploy` | Apply committed migrations |
| `npx prisma migrate status` | Check migration history and pending migrations |
| `npm run db:studio` | Inspect data with Prisma Studio |
| `npm run db:seed` | Create development fixtures |

The schema is split into domain-specific Prisma files. Keep applied migrations immutable and commit newly generated migration files alongside schema changes.

### Migration workflow

Prefer `npm run db:migrate -- --name <migration_name>` when the development database supports Prisma's shadow database workflow.

For environments where `migrate dev` cannot complete (as encountered with the hosted development database), use Prisma 7 to generate SQL from the configured database and target schema instead of manually writing routine migrations:

```bash
npx prisma migrate status

# Confirm all earlier migrations are applied before proceeding.
MIGRATION="$(date -u +%Y%m%d%H%M%S)_describe_change"
mkdir -p "prisma/migrations/$MIGRATION"

npx prisma migrate diff \
  --from-config-datasource \
  --to-schema prisma \
  --script \
  --output "prisma/migrations/$MIGRATION/migration.sql"

cat "prisma/migrations/$MIGRATION/migration.sql"
```

Review the generated SQL, confirm that it contains only the intended changes, and then apply it:

```bash
npm run db:deploy
npm run db:generate
npx prisma migrate status
```

This fallback compares the live schema to the target schema, not the full migration history, and does not provide equivalent drift detection. Custom database features such as check constraints and RLS must be preserved and independently verified. Do not apply a migration if generation failed, the SQL is unexpected, or the database contains unapplied migrations. Separate enum additions from changes that use new enum values when required by PostgreSQL's transaction rules.

## Development Seeding

The seed module creates seven development users, each with a `LOCAL` account and an independently salted Argon2id hash of the configured development password.

| Email | Status | Email verified |
| --- | --- | --- |
| `active@naserrasouli.ir` | `ACTIVE` | Yes |
| `pending@naserrasouli.ir` | `PENDING_VERIFICATION` | No |
| `inactive@naserrasouli.ir` | `INACTIVE` | Yes |
| `suspended@naserrasouli.ir` | `SUSPENDED` | Yes |
| `banned@naserrasouli.ir` | `BANNED` | Yes |
| `deletion@naserrasouli.ir` | `PENDING_DELETION` | Yes |
| `deleted@naserrasouli.ir` | `DELETED` | Yes |

These are synthetic database fixtures, not a claim that the addresses are real mailboxes. Seeding does not send emails.

To run it:

1. Confirm `DATABASE_URL` points to a dedicated development database.
2. Set `NODE_ENV=development` and `SEED_ENABLED=true`.
3. Set a private `SEED_PASSWORD` satisfying the password policy, and ensure the JWT secret is configured.
4. Execute the following commands:

```bash
npm run db:seed
npm run db:seed
```

With no existing fixtures, the first run creates seven users; the second skips all seven. Existing users are not overwritten. Each user's creation, account, verification timestamp, and status are handled in a single transaction. Successful earlier users remain if a later user's transaction fails. Concurrent seeding and repairing pre-existing incomplete fixtures are not implemented.

Disable seeding afterward by setting `SEED_ENABLED=false`. The environment guard is not a substitute for keeping development and production databases separate.

## Code Quality and Verification

```bash
npm run format
npm run format:check
npm run lint
npm run typecheck
npm run check
npm run build
```

A typical pre-commit verification sequence:

```bash
npm run db:validate && \
npm run db:generate && \
npm run format && \
npm run check && \
npm run build
```

Manual health smoke checks (with the app running on port 3000):

```bash
curl -i http://localhost:3000/api/v1/health
curl -i http://localhost:3000/api/v1/health/live
curl -i http://localhost:3000/api/v1/health/ready
```

Manual authentication checks:

- Register a new user and confirm `201`, pending verification, and a corresponding local account.
- Repeat the email and confirm the current `409` behavior.
- Submit missing names, invalid email, an invalid password, or extra fields and confirm `400`.
- Log in with the active seeded user and expect `200` and a signed access token.
- Try an incorrect password, unknown email, or an ineligible seeded user and expect the same `401` response.
- Confirm no password or password hash appears in public responses.

Formal unit, integration, end-to-end, and security tests are scheduled for Phase 9. These manual checks do not replace automated testing or demonstrate a completed security audit.

## Security

### Current controls

- Argon2id password hashing with independently generated random salts.
- Global DTO validation, whitelisting, and rejection of unexpected input fields.
- Email normalization and explicit, reusable password policy.
- Explicit response mapping and exclusion of sensitive credential fields from account summaries.
- Database uniqueness, foreign keys, provider/password integrity constraint, and RLS configuration.
- Atomic registration and controlled database transactions.
- Generic internal server errors without raw database errors in public responses.
- JWT issuer, audience, expiration, and algorithm configuration.
- Random token identifiers and cryptographically random signing secret generation.
- Development-only, opt-in seed execution.
- Generic login errors and dummy-hash verification in the login implementation.

### Pending security controls

- Runtime JWT claim validation, JWT strategy, and default-deny authentication guard.
- Rechecking user eligibility for protected requests.
- Basic registration/login rate limiting before public exposure.
- Stronger account enumeration protections for registration; the current duplicate-email `409` reveals account existence.
- Session tracking, refresh token rotation, reuse detection, revocation, and key rotation.
- Verification/recovery tokens, safe email delivery, and password reset controls.
- Advanced abuse protection, lockout policy, security event auditing, and password blocklist checks.
- Automated security tests and deployment security review.

**Do not expose the current development API to the public internet as a production authentication service.** Argon2id is deliberately resource-intensive; rate limiting and resource/concurrency safeguards are important. Production deployments also require HTTPS, secure secret storage, least-privilege database access, appropriate logging/redaction, and operational monitoring. RLS alone does not guarantee isolation when a database owner or privileged role bypasses it.

## Development Roadmap

Progress is measured by planned phases, not estimated engineering effort. Two of nine phases are complete in the project roadmap. Phase 3 is at Step 6 of 12, with login verification pending. The completed foundation and database phases were developed incrementally; the final local checks and Git history remain the authoritative evidence of implementation status.

| Phase | Scope | Status |
| --- | --- | --- |
| 1 | Project Foundation | Complete |
| 2 | Database and Users | Complete |
| 3 | Core Authentication | In progress |
| 4 | Tokens and Sessions | Planned |
| 5 | Verification and Recovery | Planned |
| 6 | OAuth Integration | Planned |
| 7 | Advanced Authentication | Planned |
| 8 | Security Hardening | Planned |
| 9 | Testing and Documentation | Planned |

### Phase 1 — Project Foundation (complete)

- [x] Initialize NestJS and strict TypeScript configuration.
- [x] Configure formatting, linting, typechecking, and build scripts.
- [x] Add typed environment configuration and Joi validation.
- [x] Integrate PostgreSQL with Prisma and manage connection lifecycle.
- [x] Implement global validation pipe, response interceptor, and exception filter.
- [x] Add versioned REST API, Swagger documentation, and health endpoints.
- [x] Establish foundational module boundaries and path aliases.

**Milestone:** a cleanly building backend foundation with a database connection and health checks.

### Phase 2 — Database and Users (complete)

- [x] Design User and Account models and provider relationships.
- [x] Create versioned migrations and integrity constraints.
- [x] Implement UsersRepository and UsersService with typed contracts.
- [x] Add reusable normalization decorators and Prisma error utilities.
- [x] Implement AccountsModule and Argon2id credential storage.
- [x] Introduce reusable database transactions.
- [x] Expand user lifecycle statuses without dedicated status workflows.
- [x] Implement development-only, repeatable database seeding.
- [x] Prepare final architecture and documentation review.

**Milestone:** users and local accounts can be managed internally without exposing unprotected user endpoints.

### Phase 3 — Core Authentication (current)

| Step | Scope | Status |
| --- | --- | --- |
| 1 | Authentication architecture and module dependencies | Complete |
| 2 | JWT and Passport configuration | Complete |
| 3 | Password policy and authentication DTOs | Complete |
| 4 | Atomic registration and safe user mapper | Complete in development sequence |
| 5 | JWT access-token generation and typed claims | Complete in development sequence |
| 6 | Login, dummy hash, and eligibility policy | Implementation milestone; local verification pending |
| 7 | Passport JWT strategy and runtime claim checks | Next |
| 8 | Global authentication guard | Planned |
| 9 | Public-route and current-user decorators | Planned |
| 10 | Protected profile read/update endpoints | Planned |
| 11 | Authentication errors and basic rate limiting | Planned |
| 12 | Swagger, manual verification, and phase review | Planned |

Steps 8 and 9 must be coordinated so that health, register, and login endpoints are explicitly public when the global guard is enabled. By default, new API endpoints will require authentication. The strategy will verify signature, expiration, issuer, audience, expected algorithm, claim types, and token type, then retrieve the current user and apply the shared eligibility policy.

Profile updates will be restricted to first and last names; email, password, and status changes will not be exposed through the profile endpoint. Phase 3 is complete when registration, login, JWT authentication, protected profile access, basic abuse controls, and API documentation have passed local verification.

### Phase 4 — Tokens and Sessions

- [ ] Design session and refresh-token persistence, including device/session metadata.
- [ ] Generate high-entropy opaque refresh tokens; store only their protected representations.
- [ ] Implement refresh-token rotation and atomic replacement.
- [ ] Detect token reuse and revoke the affected token family.
- [ ] Handle session expiration and concurrent refresh requests.
- [ ] Implement current-session logout, logout-all, and session/device management.
- [ ] Define how access-token revocation is enforced and its consistency guarantees.
- [ ] Introduce signing-key identifiers and a key-rotation policy.
- [ ] Document token lifetimes, renewal behavior, and session security trade-offs.

**Milestone:** clients can renew access securely, manage sessions, and revoke them without storing raw refresh tokens. Exact endpoint names, token lifetimes, and rotation details will be finalized in the phase design.

### Phase 5 — Verification and Recovery

- [ ] Configure SMTP and a reusable email delivery service.
- [ ] Implement secure, expiring, single-use verification tokens.
- [ ] Implement email verification and resend flows.
- [ ] Activate eligible accounts atomically when verification succeeds.
- [ ] Implement forgot-password and reset-password flows.
- [ ] Implement authenticated password changes.
- [ ] Protect recovery flows against enumeration, replay, and excessive requests.
- [ ] Define session invalidation behavior after credential changes.
- [ ] Manage token expiry, consumption, and sensitive logging.

**Milestone:** newly registered users can complete verification, sign in, and recover their account without manual database changes.

### Phase 6 — OAuth Integration

- [ ] Add Google and GitHub provider configuration.
- [ ] Implement authorization-code flows and provider callbacks.
- [ ] Validate state and use PKCE where supported/applicable.
- [ ] Validate provider identity and normalize provider profile data.
- [ ] Persist stable provider identifiers using the existing Account model.
- [ ] Implement explicit account linking and unlinking with ownership checks.
- [ ] Handle incomplete provider profile data, including required first and last names.
- [ ] Prevent automatic account linking based solely on a matching email address.
- [ ] Prevent unlinking the last usable authentication method without a recovery plan.

**Milestone:** external providers can authenticate users while preserving local account integrity and preventing account-takeover paths. Provider credentials and exact integration details will be configured in this phase.

### Phase 7 — Advanced Authentication

- [ ] Add TOTP-based two-factor authentication enrollment and verification.
- [ ] Generate one-time recovery codes and store protected representations.
- [ ] Introduce short-lived authentication challenges and completion flows.
- [ ] Implement magic-link authentication with single-use, expiring tokens.
- [ ] Implement passkey/WebAuthn registration and authentication APIs.
- [ ] Protect enrollment, recovery, and factor removal with appropriate re-authentication.
- [ ] Document client responsibilities for WebAuthn and challenge handling.

**Milestone:** support stronger and alternative authentication methods through API contracts. No frontend or browser UI is included in this repository's scope.

### Phase 8 — Security Hardening

- [ ] Expand rate limiting and brute-force protection beyond the Phase 3 baseline.
- [ ] Design account lockout and temporary security restrictions independently of lifecycle status.
- [ ] Add HTTP security headers and deployment security configuration.
- [ ] Detect and handle suspicious login activity.
- [ ] Implement structured security audit events without sensitive data exposure.
- [ ] Introduce business error codes and refine database error mapping.
- [ ] Review password rehashing, breached-password controls, and hashing resource limits.
- [ ] Review token and session edge cases, privilege boundaries, and sensitive field redaction.
- [ ] Document operational limits of in-memory rate limiting in a single-instance deployment.

**Milestone:** harden the complete authentication surface and document remaining operational risks. Essential security controls are implemented alongside their features rather than postponed entirely to this phase.

### Phase 9 — Testing and Documentation

- [ ] Write unit tests for services, policies, validators, and utilities.
- [ ] Write integration tests against an isolated database.
- [ ] Write end-to-end tests for authentication and protected endpoints.
- [ ] Cover rollback, concurrency, refresh reuse, expiration, and recovery scenarios.
- [ ] Add security regression tests and credential exposure checks.
- [ ] Benchmark password hashing and authentication performance.
- [ ] Configure GitHub Actions for automated checks and tests.
- [ ] Publish a Postman collection or equivalent API examples.
- [ ] Complete architecture and security documentation.
- [ ] Prepare a versioned release after verification.

**Milestone:** a documented, reproducible, tested release with explicit security and deployment limitations.

## Design Decisions and Limitations

| Decision | Rationale |
| --- | --- |
| Modular Monolith | Maintain clear boundaries without distributed-system overhead |
| PostgreSQL as the source of truth | Relational integrity and explicit transactional operations |
| Separate User and Account models | Support multiple authentication methods without embedding passwords in user profiles |
| Required first and last names | Consistent user identity records across registration methods |
| DTO validation at input boundaries | Avoid duplicating format validation in application services; non-HTTP callers must validate inputs explicitly |
| Shared business access policy | Consistent eligibility checks without status-specific workflows |
| HS256 initially | Simple single-service JWT signing; key rotation is planned separately |
| Opaque refresh tokens | Planned server-side lifecycle management, rotation, and revocation |
| API-only scope | No frontend, views, or built-in account management UI |
| No distributed infrastructure in v1 | No Redis, message queues, event-driven architecture, CQRS, microservices, or Docker requirement |
| No RBAC/ABAC in v1 | Authentication is the focus; a full authorization policy system is outside current scope |

Newly registered users cannot complete normal login until their email is verified. Public email verification is not implemented yet, so verified seed users are used for login development. Session and revocation semantics are also not complete. Additional lifecycle states are stored and evaluated by a common access policy, not by scheduled workflows or a state machine.

### Version control

The project uses Conventional Commits and phase-oriented milestones. Suggested milestone tag naming:

```text
phase-1-complete
phase-2-complete
phase-3-complete
...
```

Create tags only after the relevant checks pass and verify their presence in the actual repository. Do not tag an unfinished phase as complete.

## Author

**Mohammad Naser Rasouli**

- [GitHub](https://github.com/naserrasoulii)

---

NestJS Auth Engine is an independently developed backend engineering portfolio project. Features marked as planned are design targets, not claims of currently available functionality or security certification.
