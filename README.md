# Movie Recommendation Engine

![Movie Recommendation Engine Preview](./assets/preview.svg)

> **Recommender Systems (MINOR PROJECT 07)** · Part of the [BHOWMAVERSE](https://github.com/bhowmay-tech/bhowmaverse) Project Ecosystem by **Gagan Sai Sarva Bhowma**.

## Problem Statement

Generic popularity lists ignore what makes someone love a film — pacing, mood, themes, and auteur style.

## Solution

Encodes a curated 24-film catalog into weighted feature vectors (genres, mood tags, director, era) and ranks matches via cosine similarity with transparent match explanations.

## Key Features

- 24-film curated multi-genre vector catalog
- Cosine-similarity ranking by favorite film or mood
- Filterable by genre, era, and minimum rating
- Transparent "Why recommended" shared feature breakdown
- Interactive discovery interface

## Architecture

```mermaid
flowchart LR
  UI["Interactive Web UI (HTML/CSS/JS)"] --> API["Node.js REST API (server.mjs)"]
  API --> ENGINE["Core Engine (src/engine.mjs)"]
  ENGINE --> DEMO["Deterministic Local Demo / Algorithmic Mode"]
  ENGINE -. Optional env key .-> EXT["External AI API (Optional)"]
```

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for module responsibilities and extension points.

## Tech Stack

- **Node.js**
- **Cosine Similarity**
- **Vector Ranking**
- **REST API**
- **HTML/CSS/JS**

## Getting Started

### Prerequisites
- Node.js **18+** (zero external npm install required — runs natively using Node built-ins)

### Installation & Run

```bash
git clone https://github.com/bhowmay-tech/movie-recommendation-engine.git
cd movie-recommendation-engine
cp .env.example .env   # optional — demo/algorithmic mode works out of the box
npm start
```

Open **http://localhost:4107** in your browser.

### Run Automated Tests

```bash
npm test
```

## Environment Variables (Optional)

| Variable | Description | Default |
|---|---|---|
| `PORT` | HTTP server port | `4107` |
| `AI_API_KEY` | Optional external AI API key for enhanced synthesis | _(not set — local engine active)_ |

> Never commit `.env` files or API keys.

## License

MIT License — see [LICENSE](./LICENSE).
