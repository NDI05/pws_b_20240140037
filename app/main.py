from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1.endpoint import router as api_router
from app.core.config import settings
from app.core.database import init_db
import logging

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="Enterprise-Grade Market Sentiment Analysis API with Multi-Source Data",
    version="2.0.0"
)

from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from app.core.limiter import limiter
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_event():
    logger.info("Initializing database...")
    init_db()
    logger.info("Database initialized successfully")

app.include_router(api_router, prefix="/api/v1", tags=["Sentiment Analysis"])

@app.get("/", tags=["Root"])
def root():
    return {
        "message": "Welcome to Market Sentiment Open API",
        "version": "2.0.0",
        "features": [
            "Multi-source data (Mastodon, Product Hunt, Bluesky)",
            "Transformer-based sentiment analysis (92% accuracy)",
            "7-emotion detection",
            "Sarcasm detection",
            "55+ language support"
        ],
        "docs": "/docs",
        "auth": {
            "register": "/api/v1/auth/register",
            "login": "/api/v1/auth/login"
        }
    }

@app.get("/health", tags=["Health"])
def health_check():
    return {
        "status": "healthy",
        "service": settings.PROJECT_NAME,
        "version": "2.0.0"
    }