from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    PROJECT_NAME: str = "Market Sentiment Open API"
    API_V1_STR: str = "/api/v1"
    
    # Mastodon Configuration (Optional)
    MASTODON_BASE_URL: str = ""
    MASTODON_CLIENT_ID: str = ""
    MASTODON_CLIENT_SECRET: str = ""
    MASTODON_ACCESS_TOKEN: str = ""

    # Product Hunt Configuration
    PRODUCT_HUNT_API_KEY: str = ""
    PRODUCT_HUNT_API_SECRET: str = ""
    PRODUCT_HUNT_TOKEN: str = ""
    
    # Bluesky Configuration
    BLUESKY_HANDLE: str = ""
    BLUESKY_PASSWORD: str = ""

    # API Security
    API_KEY_NAME: str = "X-API-KEY"
    SECRET_API_KEY: str = "sk-market-sentiment-2026-key-01"
    
    # JWT Authentication
    SECRET_KEY: str = "your-secret-key-change-this-in-production-use-openssl-rand-hex-32"
    
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

settings = Settings()