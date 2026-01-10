# SentimentAI Platform - System Documentation

## Overview

SentimentAI adalah platform SaaS untuk analisis sentimen dan emosi menggunakan model Transformer (RoBERTa & DistilRoBERTa). Platform ini menyediakan API untuk analisis teks langsung maupun analisis pasar dari berbagai sumber sosial media.

## Architecture

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Next.js 16    │────▶│   FastAPI       │────▶│  Transformer    │
│   Frontend      │     │   Backend       │     │  Models (ML)    │
└─────────────────┘     └─────────────────┘     └─────────────────┘
         │                      │                        │
         │                      ▼                        │
         │              ┌─────────────────┐              │
         │              │   SQLite DB     │              │
         │              │   (Users, Keys) │              │
         │              └─────────────────┘              │
         │                      │                        │
         ▼                      ▼                        ▼
┌─────────────────────────────────────────────────────────────────┐
│                    External Data Sources                         │
│         Mastodon  │  Product Hunt  │  Bluesky                   │
└─────────────────────────────────────────────────────────────────┘
```

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 16, React, TypeScript, Tailwind CSS, Shadcn UI |
| Backend | FastAPI, Python 3.14, SQLAlchemy |
| ML Models | HuggingFace Transformers (RoBERTa, DistilRoBERTa) |
| Database | SQLite |
| Auth | JWT Tokens, API Keys |

## User Roles

| Role | API Keys | Request Limit |
|------|----------|---------------|
| USER | Max 3 | 1,000/key |
| OWNER | Unlimited | Unlimited |

## API Endpoints

### Public Endpoints
- `GET /` - API Info
- `GET /health` - Health Check
- `GET /docs` - Swagger UI

### Protected Endpoints (X-API-Key required)
- `POST /api/v1/sentiment/analyze` - Direct text analysis
- `GET /api/v1/analyze?keyword=xxx` - Market analysis

## Diagrams

| File | Description |
|------|-------------|
| `use_case_diagram.puml` | Use Case Diagram - Actor interactions |
| `class_diagram.puml` | Class Diagram - System structure |
| `system_flow.puml` | Sequence Diagram - Request flows |

## How to View PlantUML Diagrams

1. **VS Code Extension**: Install "PlantUML" extension
2. **Online**: Copy content to [plantuml.com](https://www.plantuml.com/plantuml/uml)
3. **CLI**: `java -jar plantuml.jar diagram.puml`

## System Flow

### 1. User Registration
```
User → Frontend → POST /api/auth/register → Create User → Return JWT
```

### 2. API Key Creation
```
User → Dashboard → POST /api/users/api-keys → Generate Key → Show Once
```

### 3. Text Analysis
```
Client → POST /sentiment/analyze → Validate Key → ML Analysis → Return Result
```

### 4. Market Analysis
```
Client → GET /analyze → Check Cache → Fetch Social Data → ML Analysis → Return
```

## Models Used

| Model | Purpose | Accuracy |
|-------|---------|----------|
| cardiffnlp/twitter-roberta-base-sentiment-latest | Sentiment (pos/neg/neu) | 92% |
| j-hartmann/emotion-english-distilroberta-base | 7 Emotions | 88% |

## Emotions Detected

1. Joy
2. Sadness
3. Anger
4. Fear
5. Surprise
6. Disgust
7. Neutral
