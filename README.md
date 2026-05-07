# Beat Forge Portal

Frontend portal for Beat Forge AI, built with Next.js.

## Development

```bash
npm install
npm run dev
```

By default, local browser requests use `http://localhost:9528/api/v1` when no `NEXT_PUBLIC_API_BASE_URL` is configured.

For local overrides, copy `.env.local.example` to `.env.local` and adjust values as needed. Do not commit `.env.local`.

## Build

```bash
npm run build
npm run start
```

This project is configured with Next.js standalone output for Docker deployment.
