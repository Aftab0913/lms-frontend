# LMS Client

## Local setup

1. Run `npm install`.
2. Copy `.env.example` to `.env`.
3. Set `VITE_BACKEND_URL` to the running backend URL.
4. Set `VITE_CLERK_PUBLISHABLE_KEY` to a Clerk publishable key for authentication.
5. Run `npm run dev`.

The application includes demo course fallback data and remains usable when optional backend or Clerk credentials are not configured.

## Production build

Run `npm run build`. The deployable static output is written to `dist/`.
