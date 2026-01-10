# app/core/security.py
from fastapi import Security, HTTPException, status
from fastapi.security.api_key import APIKeyHeader
from app.core.config import settings

# Memberitahu FastAPI untuk mencari kunci di Header 'X-API-KEY'
api_key_header = APIKeyHeader(name=settings.API_KEY_NAME, auto_error=False)

async def get_api_key(
    api_key_header: str = Security(api_key_header),
):
    # Cek apakah kunci ada dan benar
    if api_key_header == settings.SECRET_API_KEY:
        return api_key_header
    
    # Jika salah atau tidak ada, berikan error 401 Unauthorized
    raise HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid API Key. Please provide a valid X-API-KEY in the header.",
    )