# AZBuildingsApi

Backend Node.js/TypeScript service with Prisma + PostgreSQL.

## Stack
- Node.js 20
- Express
- Prisma ORM
- PostgreSQL
- Jest (tests)
- Zod (validation)
- JWT + BCrypt (auth)

## Quick Start
```bash
cp .env.example .env
npm install
npm run prisma:generate
npx prisma migrate dev --name init
npm run dev
```

### Database Connection Notes
Container hostname `db` is only resolvable from within other docker services. If you run Prisma commands on your host machine, use the published port and `localhost`.

- Host (outside Docker): `postgresql://postgres:postgres@localhost:5434/azbuildings?schema=public`
- Inside container (api service): `postgresql://postgres:postgres@db:5432/azbuildings?schema=public`

You can choose either approach:
1. Host-based dev (fast iteration): keep `DATABASE_URL` pointing to localhost and run `npx prisma migrate dev` directly.
2. In-container migration (mirrors production):
  ```bash
  docker compose up -d
  docker compose exec api npx prisma migrate dev --name init
  ```

If you see `P1001: Can't reach database server at db:5432`, it means you're running on the host while `DATABASE_URL` points to `db`. Switch to localhost or run the command inside the container.

### Multiple Environment Files
Provided env files:
- `.env.local` for host development (uses `localhost:5434`)
- `.env.prod` for container/prod style (uses `db:5432`)

Workflow examples:
```bash
cp .env.local .env           # switch to local dev
npm run migrate:local        # applies migrations locally
npm run dev:local            # start dev server

cp .env.prod .env            # switch to container/prod style
docker compose up -d
npm run migrate:container    # runs migrate inside api container
```

Scripts added:
- `migrate:local` copies `.env.local` then runs migrate
- `migrate:container` runs migrate inside container
- `dev:local` / `dev:prod` convenience dev starts

Avoid editing `.env` directly; treat it as a working copy of one of the template envs.

## Docker
```bash
docker compose up --build
```

On first run the container entry command applies migrations automatically. To create a new migration locally:
```bash
npx prisma migrate dev --name <migration_name>
```

## Scripts
- `npm run dev` development with tsx watch
- `npm run build` build TypeScript
- `npm start` run compiled server
- `npm test` run tests

## Structure
```
src/
  domain/ (entities, repository interfaces)
  application/ (use cases, services)
  infrastructure/prisma (Prisma client, repository impl)
  interface/http (routes, controllers, middleware)
```

## Next Steps
### API Endpoints (current)

Users (base path: /users)
- POST /users  Create user { email, password, name, roles? }
- GET /users   List users
- GET /users/:id  Get one
- PUT /users/:id  Update any subset of { email, password, name, roles }
- DELETE /users/:id  Remove
- POST /users/login  Login (email, password) => { token, user }
- POST /users/refresh  Exchange refreshToken => { token, refreshToken }
- POST /users/logout  Revoke refreshToken (idempotent, returns 204)

Materials / Locations (base path: /)
- POST /materials
- GET /materials
- GET /materials/:id
- PUT /materials/:id
- DELETE /materials/:id
- POST /locations
- GET /locations
- PUT /locations/:id
- DELETE /locations/:id


All material/location routes require a valid JWT in the Authorization header:

Authorization: Bearer <token>

Obtain a token via POST /users/login.

### Environment Variables
PORT= API listen port (default 3001)
DATABASE_URL= Prisma connection string
JWT_SECRET= Secret key for JWT signing
BCRYPT_SALT_ROUNDS= Cost factor for password hashing
REFRESH_TOKEN_DAYS= Days until a refresh token expires (default 7)

### Improvements To Consider
- Authentication/login route issuing JWT (verify password and sign token)
- Role-based authorization middleware
- Pagination & filtering in list endpoints
- OpenAPI/Swagger documentation (e.g. using zod-to-openapi) 
- Request/response DTO mappers to hide internal fields (password hash)
- Seed script for initial admin user & roles
- CI workflow running tests + lint + Prisma migration check

### Running Tests
```bash
npm test
```

### Linting / Formatting
Add ESLint + Prettier (not included yet) if desired.

---
### Seeding
Set optional environment variables before running seed:

ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin

Run:
```bash
npm run prisma:seed
```

This creates roles (ADMIN, USER) and an admin account if missing.

### Auth & Refresh Flow
1. User logs in via /users/login receiving access `token` (JWT) + `refreshToken` (opaque).
2. Access token used in `Authorization: Bearer <token>` header for protected routes.
3. When access token expires (default 1h), call POST /users/refresh with JSON `{ "refreshToken": "..." }` to receive a new pair (rotated refresh token + new access token). Old refresh token is revoked.
4. If a refresh token is expired or revoked, client must re-login.
5. Logout: call POST /users/logout with `{ "refreshToken": "..." }` to revoke; subsequent refresh attempts with that token will fail.

Consider storing refresh tokens server-side only (httpOnly cookie) in future hardening.

Feel free to ask for any of the improvements and they can be scaffolded next.
