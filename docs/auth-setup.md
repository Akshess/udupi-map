# Udupi Map authentication setup

## Supabase Auth

1. In Supabase, enable **Email** sign-in and email confirmations.
2. Set the Site URL to the deployed frontend origin. Add these redirect URLs:
   - `http://localhost:3000/auth/callback`
   - `https://go-udupi.vercel.app/auth/callback`
   - Add the same callback path for any preview or custom domains you use.
3. Run [`supabase/migrations/202612190001_profiles_auth.sql`](../supabase/migrations/202612190001_profiles_auth.sql) in the SQL editor. The migration creates `public.profiles` only if it is absent. For an existing table it requires a UUID `id` column, leaves its columns untouched, enables row level security, and adds self-only policies. It stops if it finds unhandled required columns so you can review the actual schema first.
4. Set the frontend environment in `.env.local` (use `.env.example` as the template):

   ```dotenv
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-publishable-or-anon-key
   NEXT_PUBLIC_API_URL=http://localhost:8000
   ```

   The public key is safe for the browser when Row Level Security is enabled. Never use the service-role key in the frontend.

The callback at `/auth/callback` exchanges Supabase PKCE codes for the browser session. Email confirmation returns to `/profile`; password recovery returns to `/reset-password`. Configure Supabase SMTP for production delivery.

## FastAPI

Set these variables in the backend deployment (see `udupi-map-backend/.env.example`):

```dotenv
SUPABASE_AUTH_URL=https://your-project.supabase.co
SUPABASE_JWT_AUDIENCE=authenticated
SUPABASE_DB_URL=postgresql://...your-existing-database-connection...
FRONTEND_ORIGINS=https://go-udupi.vercel.app,http://localhost:3000
```

`SUPABASE_AUTH_URL` is the Supabase project URL. FastAPI verifies issuer, audience, expiration, subject and the signature using Supabase JWKS for ES256/RS256 tokens. If the project still uses legacy HS256 signing, set `SUPABASE_JWT_SECRET` **only in the backend secret store**; rotate to asymmetric signing when possible. The backend never accepts an unsigned token or trusts user-editable metadata for admin access.

`SUPABASE_DB_URL` is separate from the project URL. `DATABASE_URL` is also accepted; `SUPABASE_URL` remains a fallback for older deployments that used it as a PostgreSQL DSN. The existing `users`, `events` and `event_schedules` tables are not altered by the auth migration.

The API endpoint `GET /auth/me` returns the verified identity. Event listing remains public. Creating events and schedules requires a verified bearer token; updating and deleting events requires the server-managed Supabase `app_metadata.role = "admin"` claim because the legacy event schema has no Supabase user ownership mapping. Do not put an admin role in `user_metadata`.

## Local checks

```powershell
# Frontend, from udupi-map/
npm install
npx tsc --noEmit --incremental false
npm run lint
npm run build

# Backend, from udupi-map-backend/ using its virtual environment
venv\Scripts\python.exe -m compileall src
venv\Scripts\python.exe -m unittest discover
```

Email delivery, deployed redirect URLs, and production database connectivity must be verified in the Supabase project because they cannot be checked from source alone.
