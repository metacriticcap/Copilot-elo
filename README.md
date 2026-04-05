# Copilot Elo

There are at least 78 things called Microsoft Copilot. This app lets people vote on which one is the best, using an Elo rating system.

Inspired by [Tey Bannerman's research](https://teybannerman.com/strategy/2026/03/31/how-many-microsoft-copilot-are-there.html).

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure Upstash Redis

Create a free Redis database at [console.upstash.com](https://console.upstash.com) and add these environment variables:

```
UPSTASH_REDIS_REST_URL=your_url_here
UPSTASH_REDIS_REST_TOKEN=your_token_here
```

### 3. Run locally

```bash
npm run dev
```

### 4. Deploy to Vercel

Connect your GitHub repo to Vercel and add the Upstash Redis environment variables in the Vercel dashboard. Alternatively, install the Upstash integration from the Vercel Marketplace for automatic configuration.

## Architecture

- **Framework**: Next.js 14 (App Router)
- **Storage**: Upstash Redis (serverless, auto-scaling)
- **Styling**: Tailwind CSS
- **Rating**: Standard Elo algorithm (K=32, base 1200)
- **Deployment**: Vercel (serverless functions)
