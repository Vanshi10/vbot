# vbot

> A fast, open-source AI chat assistant built with Next.js, Groq, and the AI SDK.

Built by **[Vanshika Juneja](https://github.com/vanshikajuneja-eth)** · Powered by [Groq](https://groq.com)

---

## Features

- **Multi-model switching** — GPT OSS 120B, GPT OSS 20B, Qwen3.8 27B via Groq's free-tier API
- **Artifacts panel** — generate and edit code, documents, and spreadsheets alongside the chat
- **Persistent chat history** — Neon Serverless Postgres with paginated sidebar history
- **File uploads** — attach images and files to your messages (Vercel Blob)
- **Auth** — email/password login and guest sessions via Auth.js
- **Dark/light mode** — system-aware theme with one-click toggle
- **Rate limiting** — per-IP Redis-backed rate limiter in production
- **Streaming** — real-time token streaming with resumable stream support

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| AI | Groq API via Vercel AI SDK |
| Database | Neon Serverless Postgres + Drizzle ORM |
| Auth | Auth.js (NextAuth v5) |
| Storage | Vercel Blob |
| Cache | Redis (Upstash or Vercel KV) |
| UI | Tailwind CSS v4, shadcn/ui, Radix UI |

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm 12+
- A free [Groq API key](https://console.groq.com/keys)
- A Postgres database (e.g. [Neon](https://neon.tech))

### Local Setup

1. Clone the repo:

```bash
git clone https://github.com/vanshikajuneja-eth/vbot.git
cd vbot
```

2. Copy the example env file and fill in your values:

```bash
cp .env.example .env.local
```

```env
AUTH_SECRET=           # openssl rand -base64 32
GROQ_API_KEY=          # https://console.groq.com/keys
POSTGRES_URL=          # your Neon / Postgres connection string
BLOB_READ_WRITE_TOKEN= # Vercel Blob token
REDIS_URL=             # optional — enables rate limiting
```

3. Install dependencies and run migrations:

```bash
pnpm install
pnpm db:migrate
pnpm dev
```

App runs at [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/vanshikajuneja-eth/vbot)

Set the five environment variables above in your Vercel project settings before deploying.

## Project Structure

```
app/
  (auth)/       — login, register, NextAuth routes
  (chat)/       — main chat UI + all API routes
artifacts/      — code, text, sheet artifact renderers
components/
  chat/         — ChatShell, Messages, Sidebar, Header …
  ui/           — shadcn/ui primitives
lib/
  ai/           — models, prompts, tools
  db/           — Drizzle schema, queries, migrations
hooks/          — useActiveChat, useArtifact, useMessages …
```

## About the Author

Built by [Vanshika Juneja](https://portfolio-v-neon.vercel.app/) — Technology, AI & Operations Leader with a background in full-stack development, AI data projects (RLHF, red-teaming, code evaluation), and building large-scale teams.

## License

MIT © [Vanshika Juneja](https://github.com/vanshikajuneja-eth)
