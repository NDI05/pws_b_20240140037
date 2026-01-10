"""
Pydantic Schemas for Authentication
Request and response models for auth endpoints
"""
from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from datetime import datetime

# ============================================================================
# Request Schemas
# ============================================================================

class UserRegister(BaseModel):
    """User registration request"""
    email: EmailStr
    password: str = Field(..., min_length=8)
    full_name: Optional[str] = None
    company: Optional[str] = None

class UserLogin(BaseModel):
    """User login request"""
    email: EmailStr
    password: str

class APIKeyCreate(BaseModel):
    """API key creation request"""
    name: str = Field(..., min_length=1, max_length=255)
    usage_limit: int = Field(default=1000, ge=100, le=100000)

# ============================================================================
# Response Schemas
# ============================================================================

class UserResponse(BaseModel):
    """User response model"""
    id: str
    email: str
    full_name: Optional[str]
    company: Optional[str]
    role: str
    is_active: bool
    is_verified: bool
    created_at: datetime
    last_login: Optional[datetime]
    
    class Config:
        from_attributes = True

class TokenResponse(BaseModel):
    """Token response model"""
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

class APIKeyResponse(BaseModel):
    """API key response model"""
    id: str
    name: str
    key_prefix: str
    key: Optional[str] = None  # Only included on creation
    usage_limit: int
    usage_count: int
    usage_percentage: float
    is_active: bool
    created_at: datetime
    last_used: Optional[datetime]
    
    class Config:
        from_attributes = True

class MessageResponse(BaseModel):
    """Generic message response"""
    message: str
    success: bool = True
