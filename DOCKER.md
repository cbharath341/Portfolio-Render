# Running locally with Docker (Option A: Supabase local)

Run the app and Supabase entirely on your machine—no cloud or payment required.

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/) and Docker Compose
- [Supabase CLI](https://supabase.com/docs/guides/cli) (`npm i -g supabase` or see their install guide)

## Steps

### 1. Start Supabase locally

From the project root:

```bash
supabase start
```

Wait until it’s up, then run:

```bash
supabase status
```

Note the **API URL** (e.g. `http://127.0.0.1:54321`) and the **service_role** key (under "API Keys").

### 2. Configure environment

Copy the example env file and fill in the Supabase key:

```bash
cp .env.example .env
```

Edit `.env` and set:

- `VITE_SUPABASE_URL=http://host.docker.internal:54321` (so the app container can reach Supabase on your host; port must match `supabase status`)
- `SUPABASE_SERVICE_ROLE_KEY=<paste the service_role key from supabase status>`

### 3. Run the app in Docker

```bash
docker compose up --build
```

Open [http://localhost:5001](http://localhost:5001) (port 5001 is used to avoid conflict with macOS Control Center on 5000). The app talks to your local Supabase; nothing is sent to the cloud.

### 4. Apply migrations (first time)

If the database is empty, apply the project migrations:

```bash
supabase db reset
```

Or run the SQL in `supabase/migrations/` against the local DB (see Supabase CLI docs).

## Stopping

- Stop the app: `docker compose down`
- Stop Supabase: `supabase stop`

## Notes

- **Linux**: If `host.docker.internal` doesn’t resolve inside the container, ensure Docker Compose v2+ or add `extra_hosts: - "host.docker.internal:host-gateway"` (already in `docker-compose.yml` for recent Compose).
- **Supabase Studio**: After `supabase start`, you can open the local Studio URL from `supabase status` to inspect data and auth.
- **macOS**: Port 5001 is used for the app because Control Center (AirPlay Receiver) often uses port 5000.
