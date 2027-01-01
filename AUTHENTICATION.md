# Authentication and Database Reference

This document describes the registration and login integration currently implemented in this repository.

## 1. Overview

The React frontend communicates with the Spring Boot API using JSON requests. Spring Security authenticates users against PostgreSQL-backed user records. Passwords are stored as BCrypt hashes. Successful login returns a signed JWT in an HttpOnly cookie; JavaScript does not read or store the token.

The current application routes are:

| Frontend path | Purpose |
| --- | --- |
| `/login` | Sign in |
| `/register` | Create an account |
| `/dashboard` | Authenticated overview and quick actions |
| `/documents` | Document API placeholder |
| `/ai-chat` | AI chat API placeholder |
| `/conversations` | Conversation API placeholder |
| `/workspaces` | Workspace API placeholder |
| `/settings` | Settings API placeholder |

The dashboard is an authenticated knowledge-management shell with overview cards, quick links, activity and getting-started empty states. Document, AI chat, conversation, workspace, and settings pages are explicit placeholders until their backend APIs exist.

## 2. API

The default backend address is `http://localhost:8080`. The frontend API base can be changed with `VITE_API_BASE_URL`.

### Register

**Request:** `POST /api/auth/register`

```json
{
  "fullName": "Example Person",
  "email": "person@example.com",
  "password": "StrongPass1!"
}
```

The frontend checks the confirmation password but does not send it to the backend.

**Success:** `201 Created`

```json
{
  "id": 1,
  "fullName": "Example Person",
  "email": "person@example.com"
}
```

The response contains no password or password hash.

**Validation rules:**

- Full name is required and must be 2–120 characters.
- Email is required, must be valid, and is limited to 254 characters.
- Password is required, 8–72 characters, and must include uppercase and lowercase letters, a number, and a special character.
- Email is trimmed and lowercased before checking uniqueness and storing.

**Errors:**

- `400 Bad Request`: request validation failed.
- `409 Conflict`: an account already uses that email.

Validation errors use this structure:

```json
{
  "message": "Please check the submitted fields.",
  "fieldErrors": {
    "email": "Enter a valid email address."
  }
}
```

Duplicate email uses:

```json
{
  "message": "An account with this email address already exists.",
  "fieldErrors": {}
}
```

### Login

**Request:** `POST /api/auth/login`

```json
{
  "email": "person@example.com",
  "password": "StrongPass1!",
  "rememberMe": false
}
```

`rememberMe` is optional and defaults to false. Credentials are checked by Spring Security using the stored BCrypt hash.

**Success:** `200 OK`

```json
{
  "expiresInSeconds": 1800,
  "user": {
    "id": 1,
    "fullName": "Example Person",
    "email": "person@example.com"
  }
}
```

The response also sets the `knowledge_assistant_auth` cookie. It is HttpOnly, SameSite=Strict, and scoped to `/api`. It is a browser-session cookie by default; when `rememberMe` is true, both the cookie and JWT expire after seven days. The normal JWT lifetime is 30 minutes.

**Authentication failure:** `401 Unauthorized`. Incorrect passwords and unknown email addresses use the same message: “Email or password is incorrect.”

### Current user

**Request:** `GET /api/auth/me`

The browser includes the HttpOnly cookie automatically. The API verifies the JWT and returns:

```json
{
  "id": 1,
  "fullName": "Example Person",
  "email": "person@example.com"
}
```

A missing, invalid, or expired token is rejected with `401 Unauthorized`.

### Logout

**Request:** `POST /api/auth/logout`

**Success:** `204 No Content`

The response expires the authentication cookie. JWTs are stateless, so a copied token would remain valid until its expiry.

## 3. Database

### PostgreSQL connection

The backend uses these environment variables:

| Variable | Purpose | Default |
| --- | --- | --- |
| `DATABASE_URL` | JDBC connection URL | `jdbc:postgresql://localhost:5433/knowledge_assistant` |
| `DB_USERNAME` | PostgreSQL user | Required |
| `DB_PASSWORD` | PostgreSQL password | Required |

The Docker Compose service uses the `pgvector/pgvector:pg17` image and maps host port `5433` to container port `5432`. Compose requires `POSTGRES_DB`, `POSTGRES_USER`, and `POSTGRES_PASSWORD`.

### Table created by JPA

There were no existing user entities or migrations when authentication was added. JPA currently manages the new table with `spring.jpa.hibernate.ddl-auto=update`.

| Table | Column | Type/constraint | Purpose |
| --- | --- | --- | --- |
| `app_users` | `id` | Generated primary key (`BIGINT`) | User identifier |
| `app_users` | `full_name` | `VARCHAR(120) NOT NULL` | User’s display name |
| `app_users` | `email` | `VARCHAR(254) NOT NULL UNIQUE` | Normalized login email |
| `app_users` | `password_hash` | `VARCHAR(60) NOT NULL` | BCrypt hash |

The unique constraint is named `uk_app_users_email`. No migration tool or migration files are present; the table is created or updated by Hibernate at application startup.

## 4. Security and configuration

- Password encoding uses Spring Security’s `BCryptPasswordEncoder`.
- Login uses Spring Security’s `AuthenticationManager` and the application’s `UserDetailsService`.
- JWTs are signed with HS256. The issuer is `knowledge-assistant`; the subject is the normalized email, and the token includes the user’s name, issue time, and expiration.
- `JWT_SECRET` must be Base64 that decodes to at least 32 random bytes. It has no application default and must not be committed.
- The API is stateless. Auth requests and CORS preflight requests are public; other requests require valid authentication.
- CORS allows the configured frontend origin, credentials, and the API’s GET, POST, and OPTIONS methods. It does not use a wildcard origin.
- `COOKIE_SECURE` defaults to false for local HTTP development. Set it to true when serving over HTTPS.
- `FRONTEND_ORIGIN` defaults to `http://localhost:5173`.

## 5. Frontend behavior

The shared API helper in `frontend/src/lib/authApi.js` sends credentialed requests so the browser can store and send the HttpOnly cookie.

- Registration sends full name, email, and password; the confirmation password remains frontend-only.
- After successful registration, the user is taken to Login with a success message.
- Login disables the submit button while a request is running and shows server, validation, credential, and network errors.
- Successful login routes to `/dashboard`.
- The shared dashboard layout requests `GET /api/auth/me` to verify the cookie and load the user for dashboard and placeholder routes.
- Sign-out calls the logout endpoint and returns to Login after the cookie is cleared.
- Existing password visibility and strength feedback remain in place.

## 6. Local setup

In PowerShell, generate local database and JWT secrets in the terminal where the backend will run:

```powershell
$env:POSTGRES_DB = "knowledge_assistant"
$env:POSTGRES_USER = "ka_local"
$env:POSTGRES_PASSWORD = [Convert]::ToBase64String([Security.Cryptography.RandomNumberGenerator]::GetBytes(24))
$env:DB_USERNAME = $env:POSTGRES_USER
$env:DB_PASSWORD = $env:POSTGRES_PASSWORD
$env:JWT_SECRET = [Convert]::ToBase64String([Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
$env:FRONTEND_ORIGIN = "http://localhost:5173"
docker compose up -d
```

Then start the backend from the `backend` directory with `./mvnw.cmd spring-boot:run`, and start the frontend from `frontend` with `npm run dev`.

## 7. Verification and limits

The Maven suite uses an isolated H2 database for auth integration tests. It covers successful registration and login, BCrypt persistence, duplicate email, invalid registration, equivalent errors for wrong passwords and missing users, protected current-user access, and persistent Remember me cookies.

The direct PostgreSQL connectivity test is opt-in with `RUN_POSTGRES_INTEGRATION_TESTS=true`; it was skipped in the default test run. PostgreSQL-backed registration was therefore not exercised against a running local PostgreSQL instance during implementation.

The Vite production build and ESLint checks passed. Network failure handling is implemented in the frontend API helper, but no automated frontend test runner exists in this project, so backend-unavailable behavior was not exercised end to end.

## 8. Main implementation files

| File | Responsibility |
| --- | --- |
| `backend/src/main/java/com/aika/knowledgeassistant/auth/AuthController.java` | Auth endpoints and cookie responses |
| `backend/src/main/java/com/aika/knowledgeassistant/auth/AuthService.java` | Registration, login, and current-user logic |
| `backend/src/main/java/com/aika/knowledgeassistant/auth/AppUserDetailsService.java` | Load account details for Spring Security |
| `backend/src/main/java/com/aika/knowledgeassistant/auth/JwtTokenService.java` | JWT creation and lifetime |
| `backend/src/main/java/com/aika/knowledgeassistant/config/SecurityConfig.java` | Authorization, JWT validation, BCrypt, and CORS |
| `backend/src/main/java/com/aika/knowledgeassistant/user/AppUser.java` | JPA user entity |
| `backend/src/main/java/com/aika/knowledgeassistant/user/AppUserRepository.java` | User persistence and email lookup |
| `backend/src/main/resources/application.properties` | Database and security environment configuration |
| `backend/src/test/java/com/aika/knowledgeassistant/AuthIntegrationTest.java` | Auth integration tests |
| `frontend/src/lib/authApi.js` | Credentialed API requests |
| `frontend/src/pages/Login.jsx`, `frontend/src/pages/Register.jsx` | Form submission and user feedback |
| `frontend/src/pages/Dashboard.jsx` | Authenticated dashboard home with a personalized greeting, unavailable metric states, quick actions, recent activity empty state, and getting-started links |
| `docker-compose.yml` | Local PostgreSQL service |


## 9. Repository-wide file guide

Paths below are relative to the repository root. This inventory covers the current source, configuration, documentation, and project assets. Generated folders such as `node_modules/`, `backend/target/`, and `frontend/dist/` are excluded.

### Root files

| Full path | What it does |
| --- | --- |
| `README.md` | Project overview and quick local setup for PostgreSQL, the backend, and the frontend. |
| `AUTHENTICATION.md` | This reference: auth API, database, security, setup, tests, and file-by-file project guide. |
| `.gitignore` | Keeps environment files and secrets, logs, archives, and generated build files out of Git. |
| `docker-compose.yml` | Defines the local pgvector/PostgreSQL 17 container, environment-driven credentials, persistent volume, and host port 5433 mapping. |
| `.vscode/settings.json` | Workspace editor setting for Java null-analysis behavior. |

### Backend project and build files

| Full path | What it does |
| --- | --- |
| `backend/pom.xml` | Maven project definition: Java 21, Spring Boot, Web MVC, JPA, validation, Spring Security, JWT resource-server support, PostgreSQL, and test dependencies. |
| `backend/mvnw` | Unix shell entry point for the Maven Wrapper; runs Maven without requiring a separately installed Maven. |
| `backend/mvnw.cmd` | Windows command entry point for the Maven Wrapper. |
| `backend/.mvn/wrapper/maven-wrapper.properties` | Selects the Maven Wrapper distribution and download location. |
| `backend/.gitattributes` | Sets Git text/line-ending treatment for wrapper scripts. |
| `backend/.gitignore` | Ignores Maven output and IDE-generated backend files. |

### Backend application classes

| Full path | What it does |
| --- | --- |
| `backend/src/main/java/com/aika/knowledgeassistant/KnowledgeAssistantApplication.java` | Spring Boot entry point; starts component scanning and the application context. |
| `backend/src/main/java/com/aika/knowledgeassistant/config/SecurityConfig.java` | Configures stateless Spring Security, BCrypt, JWT encoding/decoding, bearer-token resolution from the HttpOnly cookie or Authorization header, route access, and credentialed CORS. |
| `backend/src/main/java/com/aika/knowledgeassistant/user/AppUser.java` | JPA entity for the `app_users` table; contains the ID, full name, normalized email, and BCrypt hash. |
| `backend/src/main/java/com/aika/knowledgeassistant/user/AppUserRepository.java` | Spring Data repository for user persistence and normalized-email lookup/duplicate checks. |
| `backend/src/main/java/com/aika/knowledgeassistant/auth/AuthController.java` | Maps register, login, logout, and current-user HTTP endpoints; writes and expires the HttpOnly auth cookie. |
| `backend/src/main/java/com/aika/knowledgeassistant/auth/AuthService.java` | Applies registration and login operations, normalizes emails, encodes passwords, authenticates credentials, and creates safe user responses. |
| `backend/src/main/java/com/aika/knowledgeassistant/auth/AppUserDetailsService.java` | Loads stored account credentials for Spring Security authentication without returning them from the API. |
| `backend/src/main/java/com/aika/knowledgeassistant/auth/JwtTokenService.java` | Creates signed JWTs with issuer, subject, name, issue time, and expiry; selects normal or Remember me lifetime. |
| `backend/src/main/java/com/aika/knowledgeassistant/auth/EmailAlreadyExistsException.java` | Represents the duplicate-email registration condition so it can map to HTTP 409. |
| `backend/src/main/java/com/aika/knowledgeassistant/auth/ApiExceptionHandler.java` | Converts duplicate-email, bad-credential, and request-validation errors into API error responses. |

### Backend request and response classes

| Full path | What it does |
| --- | --- |
| `backend/src/main/java/com/aika/knowledgeassistant/auth/dto/RegisterRequest.java` | Validates registration full name, email, and password fields. Confirmation password is intentionally not part of the backend request. |
| `backend/src/main/java/com/aika/knowledgeassistant/auth/dto/LoginRequest.java` | Carries email, password, and optional Remember me choice for login. |
| `backend/src/main/java/com/aika/knowledgeassistant/auth/dto/UserResponse.java` | Safe public user representation: ID, full name, and email only. |
| `backend/src/main/java/com/aika/knowledgeassistant/auth/dto/AuthResponse.java` | Login response containing token lifetime and safe user information; the JWT itself is sent as a cookie. |
| `backend/src/main/java/com/aika/knowledgeassistant/auth/dto/ApiError.java` | Standard error body with a message and optional field-specific validation errors. |

### Backend configuration and tests

| Full path | What it does |
| --- | --- |
| `backend/src/main/resources/application.properties` | Configures PostgreSQL URL and environment-supplied database credentials, JPA schema update, JWT secret/lifetime, cookie Secure flag, and allowed frontend origin. |
| `backend/src/test/resources/application.properties` | Overrides the production datasource with an isolated in-memory H2 database and a test-only JWT key for automated tests. |
| `backend/src/test/java/com/aika/knowledgeassistant/AuthIntegrationTest.java` | Tests registration, BCrypt storage, safe responses, duplicate email, validation errors, login failures, authenticated current-user access, and Remember me cookie lifetime. |
| `backend/src/test/java/com/aika/knowledgeassistant/KnowledgeAssistantApplicationTests.java` | Smoke test that verifies the Spring application context starts. |
| `backend/src/test/java/com/aika/knowledgeassistant/JdbcConnectionTest.java` | Optional direct PostgreSQL connectivity check; runs only when `RUN_POSTGRES_INTEGRATION_TESTS=true`. |

### Frontend package and tooling files

| Full path | What it does |
| --- | --- |
| `frontend/package.json` | Declares React, React DOM, React Router, Vite, ESLint, and the dev/build/lint/preview scripts. |
| `frontend/package-lock.json` | Locks exact npm dependency versions and transitive dependencies for repeatable installs. |
| `frontend/vite.config.js` | Configures Vite and enables the React plugin. |
| `frontend/eslint.config.js` | Configures JavaScript/JSX linting, React Hooks rules, React Refresh rules, and generated-output ignores. |
| `frontend/.gitignore` | Excludes node modules, Vite build output, local environment files, logs, editor files, and coverage output. |
| `frontend/README.md` | Original React/Vite template notes and frontend tooling references. |

### Frontend application files

| Full path | What it does |
| --- | --- |
| `frontend/index.html` | Vite HTML entry document; provides the root mount node, favicon link, and AI Knowledge Assistant browser title. |
| `frontend/src/main.jsx` | Mounts React, enables Strict Mode, wraps the application in BrowserRouter, and loads global CSS. |
| `frontend/src/App.jsx` | Declares login and registration routes, protected dashboard routes for all sidebar sections, and fallback redirects. |
| `frontend/src/lib/authApi.js` | Sends credentialed fetch requests to auth endpoints, parses API errors, and handles network/backend failures. |
| `frontend/src/pages/Login.jsx` | Login form, email/password validation, password visibility control, loading/error/success feedback, Remember me submission, and dashboard navigation. |
| `frontend/src/pages/Register.jsx` | Registration form, name/email/password/confirmation/terms validation, password strength indicator, password visibility controls, loading/error feedback, and post-registration navigation. |
| `frontend/src/pages/Dashboard.jsx` | Renders personalized overview, quick actions, recent activity empty state, and getting-started links without inventing backend data. |
| `frontend/src/pages/DashboardPlaceholder.jsx` | Reusable explicit unavailable-state page for Documents, AI Chat, Conversations, Workspaces, and Settings. |
| `frontend/src/components/dashboard/DashboardLayout.jsx` | Loads the authenticated user, guards all dashboard routes, manages responsive sidebar state, and preserves logout behavior. |
| `frontend/src/components/dashboard/DashboardSidebar.jsx` | Renders brand, active route navigation, responsive collapse controls, authenticated user profile, and logout action. |
| `frontend/src/components/dashboard/DashboardIcon.jsx` | Reusable inline SVG icon set for dashboard navigation and panels. |
| `frontend/src/dashboard.css` | Dashboard-only visual styles for navigation, cards, empty states, feature placeholders, and responsive layouts. |
| `frontend/src/components/AuthLayout.jsx` | Shared two-column auth layout, branding, page-specific copy/highlights, content area, and privacy footer. |
| `frontend/src/components/EyeIcon.jsx` | Reusable SVG eye/eye-off icon used by password visibility buttons. |
| `frontend/src/index.css` | Global typography, colors, box sizing, document/root sizing, and baseline link/button/input styles. |
| `frontend/src/App.css` | Auth layout, branding, forms, buttons, responsive rules, validation, password strength, and registration success styles. Dashboard styling is isolated in `frontend/src/dashboard.css`. |

### Frontend public and source assets

| Full path | What it does |
| --- | --- |
| `frontend/public/favicon.svg` | Browser tab favicon referenced by `frontend/index.html`. |
| `frontend/public/icons.svg` | Public SVG icon sprite; not currently referenced by the auth screens. |
| `frontend/src/assets/hero.png` | Image asset available to frontend screens; not currently imported by the auth flow. |
| `frontend/src/assets/react.svg` | React starter-template asset; not currently imported. |
| `frontend/src/assets/vite.svg` | Vite starter-template asset; not currently imported. |

