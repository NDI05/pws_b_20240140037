"""
Usage Log Model for SaaS Platform
Tracks API usage for analytics and billing
"""
from sqlalchemy import Column, String, Integer, Float, DateTime, ForeignKey, Text
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.core.database import Base
import uuid

class UsageLog(Base):
    """
    Usage log model for tracking API calls.
    Used for analytics, billing, and monitoring.
    """
    __tablename__ = "usage_logs"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    api_key_id = Column(String(36), ForeignKey("api_keys.id", ondelete="CASCADE"), nullable=False)
    
    # Request details
    endpoint = Column(String(255), nullable=False)
    method = Column(String(10), nullable=False)
    keyword = Column(String(255), nullable=True)
    
    # Response details
    status_code = Column(Integer, nullable=False)
    response_time = Column(Float, nullable=False)  # in seconds
    data_points = Column(Integer, default=0)  # number of results returned
    
    # Error tracking
    error_message = Column(Text, nullable=True)
    
    # Metadata
    ip_address = Column(String(45), nullable=True)
    user_agent = Column(String(500), nullable=True)
    
    # Timestamp
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    
    # Relationships
    user = relationship("User", back_populates="usage_logs")
    api_key = relationship("APIKey", back_populates="usage_logs")
    
    def __repr__(self):
        return f"<UsageLog(endpoint='{self.endpoint}', status={self.status_code})>"
    
    def to_dict(self):
        """Convert usage log to dictionary"""
        return {
            "id": self.id,
            "endpoint": self.endpoint,
            "method": self.method,
            "keyword": self.keyword,
            "status_code": self.status_code,
            "response_time": round(self.response_time, 3),
            "data_points": self.data_points,
            "error_message": self.error_message,
            "ip_address": self.ip_address,
            "created_at": self.created_at.isoformat() if self.created_at else None
        }
