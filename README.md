# AI Knowledge Assistant

A multi-user AI-powered document knowledge assistant using RAG.

## Local authentication development

The backend expects PostgreSQL on port 5433 and requires environment variables for database credentials and the JWT signing key. No credentials are committed to this repository.

In PowerShell, set local values in the same terminal before starting Docker, the backend, and the frontend:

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

Then start the backend from `backend` with `./mvnw spring-boot:run` (PowerShell: `./mvnw.cmd spring-boot:run`) and the frontend from `frontend` with `npm run dev`.

The login endpoint issues a short-lived JWT in an HttpOnly, SameSite=Strict cookie. Remember me uses a seven-day cookie and token. Set `COOKIE_SECURE=true` when serving the backend over HTTPS. The frontend API base defaults to `http://localhost:8080`; override it with `VITE_API_BASE_URL` when needed.

Backend integration tests use an isolated in-memory H2 database. The direct PostgreSQL connectivity test is opt-in with `RUN_POSTGRES_INTEGRATION_TESTS=true`.
