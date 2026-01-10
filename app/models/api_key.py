"""
API Key Model for SaaS Platform
Manages user API keys with usage tracking and limits
"""
from sqlalchemy import Column, String, Integer, Boolean, DateTime, ForeignKey
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.core.database import Base
import uuid
import secrets

class APIKey(Base):
    """
    API Key model for user authentication and usage tracking.
    Each user can have multiple API keys with different limits.
    """
    __tablename__ = "api_keys"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    
    # Key details
    key = Column(String(64), unique=True, index=True, nullable=False)
    name = Column(String(255), nullable=False)  # User-friendly name
    key_prefix = Column(String(10), nullable=False)  # First 8 chars for display
    
    # Usage limits
    usage_limit = Column(Integer, default=1000, nullable=False)  # Monthly limit
    usage_count = Column(Integer, default=0, nullable=False)
    
    # Status
    is_active = Column(Boolean, default=True, nullable=False)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    last_used = Column(DateTime(timezone=True), nullable=True)
    expires_at = Column(DateTime(timezone=True), nullable=True)
    
    # Relationships
    user = relationship("User", back_populates="api_keys")
    usage_logs = relationship("UsageLog", back_populates="api_key", cascade="all, delete-orphan")
    
    @staticmethod
    def generate_key() -> str:
        """Generate a secure API key"""
        return f"sk-{secrets.token_urlsafe(32)}"
    
    def __repr__(self):
        return f"<APIKey(name='{self.name}', prefix='{self.key_prefix}')>"
    
    def to_dict(self, include_key=False):
        """Convert API key to dictionary"""
        data = {
            "id": self.id,
            "name": self.name,
            "key_prefix": self.key_prefix,
            "usage_limit": self.usage_limit,
            "usage_count": self.usage_count,
            "usage_percentage": round((self.usage_count / self.usage_limit * 100), 2) if self.usage_limit > 0 else 0,
            "is_active": self.is_active,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "last_used": self.last_used.isoformat() if self.last_used else None,
            "expires_at": self.expires_at.isoformat() if self.expires_at else None
        }
        
        if include_key:
            data["key"] = self.key
        
        return data
