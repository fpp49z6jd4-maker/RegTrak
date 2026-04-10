# Polaris

> Production-grade NX monorepo template for full-stack TypeScript applications.

Polaris gives you a single-command scaffold for a **NestJS API** + **React UI** with strict architecture, shared libraries, end-to-end testing, and a feature generator — all wired up and ready to extend.

---

## Repository structure

```
polaris/
├── apps/
│   ├── api/          # NestJS backend (layered: controller → service → repository)
│   ├── api-e2e/      # Jest + Supertest end-to-end tests
│   ├── ui/           # React + Vite frontend
│   └── ui-e2e/       # Cypress end-to-end tests
├── libs/
│   ├── shared/
│   │   ├── api-models/  # DTOs, pagination, response shapes (backend-facing)
│   │   ├── types/       # Shared TypeScript interfaces and enums
│   │   ├── utils/       # Pure utility functions (string, date)
│   │   └── ui/          # Shared React components (CSS Modules + SCSS)
│   ├── nest/
│   │   └── utils/       # PolarisLogger, HttpExceptionFilter, LoggingInterceptor, CurrentUser
│   └── react/
│       └── hooks/       # useApi, useLocalStorage
├── tools/
│   └── generators/      # NX feature generator (api | ui)
├── nx.json
├── tsconfig.base.json
├── package.json
└── pnpm-workspace.yaml
```

---

## Architecture

### Backend (NestJS) — layered

| Layer | File | Responsibility |
|---|---|---|
| Controller | `{feature}.controller.ts` | HTTP in/out, input validation, delegates to service |
| Service | `{feature}.service.ts` | Business logic, orchestration |
| Repository | `{feature}.repository.ts` | All database access, returns domain entities |
| DTO | `{feature}.dto.ts` | Request/Response shapes with class-validator |
| Exception | `{feature}.exception.ts` | Domain exceptions (never HTTP exceptions) |

### Frontend (React)

| Layer | File | Responsibility |
|---|---|---|
| Component | `{feature}.component.tsx` | Presentational UI (CSS Modules) |
| Hook | `use{Feature}.ts` | Stateful logic, extracted and composable |
| Service | `{feature}.service.ts` | HTTP calls, data transformation |

### Import aliases

| Alias | Resolves to |
|---|---|
| `@polaris/types` | `libs/shared/types/src/index.ts` |
| `@polaris/utils` | `libs/shared/utils/src/index.ts` |
| `@polaris/api-models` | `libs/shared/api-models/src/index.ts` |
| `@polaris/ui` | `libs/shared/ui/src/index.ts` |
| `@polaris/nest/utils` | `libs/nest/utils/src/index.ts` |
| `@polaris/react/hooks` | `libs/react/hooks/src/index.ts` |

---

## Module boundary rules (NX tags)

| Tag | Can depend on |
|---|---|
| `scope:api` | `scope:api`, `scope:shared` |
| `scope:ui` | `scope:ui`, `scope:shared` |
| `scope:shared` | `scope:shared` only |
| `type:feature` | `type:feature`, `type:util` |
| `type:util` | `type:util` only |

Violations are caught by `@nx/enforce-module-boundaries` at lint time.

---

## Feature generator

```bash
# Scaffold a NestJS feature (controller + service + repository + dto + exception + spec)
nx g @polaris/generators:feature --name=user --type=api

# Scaffold a React feature (component + hook + service + styles + spec)
nx g @polaris/generators:feature --name=dashboard --type=ui

# Preview without writing files
nx g @polaris/generators:feature --name=product --type=api --dry
```

Generators are **idempotent** — running twice with the same name exits cleanly with a warning.

---

## Coding standards

- **TypeScript strict mode** everywhere — no `any`
- **Naming**: `feature.layer.ts` files, `PascalCase` classes, `camelCase` functions, `_privateMethod` private members, `UPPER_SNAKE_CASE` constants
- **Import order**: Node built-ins → external packages → `@polaris/*` aliases → relative imports
- **Exceptions**: domain exceptions in services, HTTP exceptions only in controllers
- **Tests**: 80 % coverage threshold on business logic

---

## Commit conventions

```
feat(api): add user authentication service
fix(ui): correct loading state in useApi hook
refactor(shared-utils): simplify toKebabCase implementation
test(api): add edge cases for UserService
docs: update README with generator examples
chore(deps): bump NX to 19.5.0
```

---

## Environment variables

Copy `.env.example` to `.env.local` and fill in values:

```bash
cp .env.example .env.local
```

| Variable | Description | Default |
|---|---|---|
| `NODE_ENV` | Runtime environment | `development` |
| `PORT` | API port | `3000` |
| `DATABASE_URL` | PostgreSQL connection string | — |
| `REDIS_URL` | Redis connection (optional cache) | — |
| `OKTA_DOMAIN` | Okta tenant domain | — |
| `OKTA_CLIENT_ID` | Okta application client ID | — |
| `LOG_LEVEL` | Log verbosity | `debug` |

---

## Next Steps

```bash
# 1. Install dependencies (requires pnpm ≥ 9 and Node ≥ 18)
pnpm install

# 2. Copy environment template
cp .env.example .env.local
# — then edit .env.local with real values —

# 3. Install git hooks
pnpm prepare

# 4. Start the API in development mode
pnpm start          # → http://localhost:3000/api

# 5. Start the UI in development mode (separate terminal)
pnpm start:ui       # → http://localhost:4200

# 6. Run all unit tests
pnpm test

# 7. Run tests with coverage (enforces 80 % threshold)
pnpm test:coverage

# 8. Lint the entire workspace
pnpm lint

# 9. Run API end-to-end tests (API must be running)
nx e2e api-e2e

# 10. Run UI end-to-end tests (UI must be running)
nx e2e ui-e2e

# 11. Scaffold your first feature
nx g @polaris/generators:feature --name=user --type=api
nx g @polaris/generators:feature --name=user-profile --type=ui

# 12. View the NX project dependency graph
pnpm graph
```
