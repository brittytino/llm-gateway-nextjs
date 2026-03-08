# Zerly LLM Gateway

Production-grade open-source LLM gateway built with Next.js 14.

## Overview

Zerly LLM Gateway allows developers to sign in with GitHub, receive a personal API key, and call a secure proxy endpoint that forwards requests to OpenRouter.

Domain target: `https://zerly.tinobritty.me`

## Stack

- Next.js 14 (App Router) + TypeScript
- TailwindCSS + shadcn-style UI components
- Framer Motion
- Auth.js (NextAuth v5) with GitHub OAuth
- Prisma + PostgreSQL (Neon)
- Upstash Redis rate limiting
- Vercel deployment target

## Features

- Landing page with developer-first messaging
- GitHub authentication
- Onboarding flow for first-time sign-in
- API key generation and rotation
- SHA256 hashed key storage (raw key never stored)
- Secure proxy endpoint: `POST /api/v1/chat/completions`
- Upstash-backed rate limiting (20/min, 1000/day)
- Request logging by user/model/tokens
- Dashboard with usage and key management
- Documentation page
- Open-source transparency messaging

## Routes

- `/` Landing page
- `/login` GitHub authentication
- `/onboarding` First-time setup
- `/dashboard` Developer dashboard
- `/docs` API docs
- `/api/keys` Generate/rotate key
- `/api/v1/chat/completions` LLM proxy endpoint

## Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
DATABASE_URL=

GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=

OPENROUTER_API_KEY=

UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=

NEXTAUTH_SECRET=
```

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Generate Prisma client:

```bash
npm run prisma:generate
```

3. Push schema to your database (or run migrations):

```bash
npx prisma db push
```

4. Start dev server:

```bash
npm run dev
```

## Build

```bash
npm run build
```

## API Example

```bash
curl -X POST https://zerly.tinobritty.me/api/v1/chat/completions \
  -H "Authorization: Bearer sk_zerly_xxx" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "zerly/zerlino-32b",
    "messages": [
      {
        "role": "user",
        "content": "Explain recursion"
      }
    ]
  }'
```

## Deployment (Vercel)

1. Import the repository in Vercel.
2. Set all environment variables in Vercel project settings.
3. Ensure Neon PostgreSQL and Upstash Redis are reachable.
4. Deploy.

## GitHub OAuth Setup

In your GitHub OAuth App settings, configure:

- Homepage URL: `https://zerly.tinobritty.me`
- Authorization callback URL: `https://zerly.tinobritty.me/api/auth/callback/github`

If callback URL does not match exactly, GitHub shows `redirect_uri is not associated with this application`.

The app is configured for Node runtime on backend routes that need Prisma and crypto.
