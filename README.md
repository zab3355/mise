# mise

[![CI/CD](https://github.com/zab3355/mise/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/zab3355/mise/actions/workflows/ci-cd.yml)

Recipe generation powered by Groq. Name any dish and get a structured recipe with vegan, gluten-free and meat variants where they make sense, quantities that scale to any number of servings, and a matching photo from Unsplash.

## Features

- Structured LLM output: Groq JSON-schema responses, validated end to end with Zod
- Variants: classic plus vegan, gluten-free and meat versions when relevant
- Client-side scaling: changing servings rescales every quantity without a new request
- Caching and rate limiting on the API; non-recipe prompts are rejected with a clear message

## Structure

```
mise/
├── server/   Express + TypeScript API (providers, routes, services, tests)
├── src/      React + Vite web app (components, API client, tests)
└── docker-compose.yml
```

**Stack:** React 19, TypeScript, Material UI, Vite, Express 5, Zod, Vitest, Docker, nginx.

## Getting started

Prerequisites: Node 22 (`nvm use`), a [Groq API key](https://console.groq.com) and optionally an [Unsplash access key](https://unsplash.com/developers).

```bash
# API
cd server
cp .env.example .env      # add GROQ_API_KEY (and UNSPLASH_ACCESS_KEY)
npm ci
npm run dev               # http://localhost:3001

# Web (second terminal)
cd src
cp .env.example .env      # set VITE_API_BASE_URL if the API is not on port 3001
npm ci
npm run dev               # http://localhost:5173
```

## Configuration

### API (`server/.env`)

| Variable | Required | Default | Purpose |
|---|---|---|---|
| `GROQ_API_KEY` | Yes | – | Groq API key; the API won't start without it |
| `GROQ_MODEL` | No | `openai/gpt-oss-120b` | Groq model |
| `UNSPLASH_ACCESS_KEY` | No | – | Recipe photos |
| `PORT` | No | `3001` | API port |
| `CORS_ORIGINS` | No | production and local origins | Comma-separated allowed origins |
| `RATE_LIMIT_PER_MINUTE` | No | `20` | Requests per client per minute |
| `TRUST_PROXY_HOPS` | No | `2` | Reverse proxies in front of the API |

### Web (`src/.env`)

| Variable | Required | Default | Purpose |
|---|---|---|---|
| `VITE_API_BASE_URL` | No | `http://localhost:3001` in dev | API origin; production builds use the same origin |

## Docker

`docker-compose.yml` runs the published `api` and `web` images. The web container serves the app with unprivileged nginx and proxies `/api` to the API on port 3002, so set `PORT=3002` in `server/.env`.

```bash
docker compose pull
docker compose up -d
```

## API Reference

### POST `/api/recipe`

Generate a recipe with multiple variants.

**Request:**
```json
{
  "name": "spaghetti carbonara",
  "servings": 4
}
```

**Response:**
```json
{
  "data": {
    "name": "Spaghetti Carbonara",
    "description": "Classic Italian pasta dish...",
    "cookTimeMinutes": 25,
    "difficulty": "Medium",
    "servings": 4,
    "variants": {
      "base": {
        "ingredients": [
          { "name": "spaghetti", "quantity": 100, "unit": "g" },
          ...
        ]
      },
      "meat": { ... },
      "vegan": { ... },
      "glutenFree": { ... }
    },
    "instructions": [
      { "step": 1, "text": "Bring water to boil..." },
      ...
    ],
    "image": {
      "alt": "Spaghetti Carbonara dish",
      "prompt": "Italian spaghetti carbonara..."
    }
  },
  "meta": {
    "provider": "groq",
    "cached": false,
    "servings": 4
  }
}
```

### POST `/api/image`

Fetch a food image from Unsplash.

**Request:**
```json
{
  "prompt": "Italian spaghetti carbonara plated elegantly"
}
```

**Response:**
```json
{
  "url": "https://images.unsplash.com/photo-..."
}
```

### GET `/health`

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "provider": "groq"
}
```

## Development

| Command | `server/` | `src/` |
|---|---|---|
| `npm run dev` | API with reload | Vite dev server |
| `npm test` | API tests | – |
| `npm run lint` | Type check | ESLint |
| `npm run build` | Compile to `dist/` | Production bundle |

## CI/CD

Pull requests and pushes to `main`, `develop` and `feature/**` run `npm ci`, `npm audit`, build and lint for both packages, plus the API tests. Pushes to `main` then publish the `mise-api` and `mise-web` images to GitHub Container Registry. Dependabot opens weekly update PRs for npm packages, Docker base images and GitHub Actions.
