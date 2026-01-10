from sqlalchemy import Column, Integer, String, Float, DateTime, Text, JSON
from sqlalchemy.sql import func
from app.core.database import Base
from datetime import datetime

class SentimentAnalysis(Base):
    """
    Model for storing sentiment analysis results with 24-hour cache.
    Each record represents an analysis for a specific keyword.
    """
    __tablename__ = "sentiment_analyses"

    id = Column(Integer, primary_key=True, index=True)
    keyword = Column(String(255), index=True, nullable=False)
    
    # Summary statistics
    total_data = Column(Integer, default=0)
    positive_count = Column(Integer, default=0)
    negative_count = Column(Integer, default=0)
    neutral_count = Column(Integer, default=0)
    
    # Additional summary fields (Enterprise Edition)
    average_polarity = Column(Float, default=0.0)
    average_confidence = Column(Float, default=0.0)
    average_subjectivity = Column(Float, default=0.0)
    
    # Store full results as JSON
    results = Column(JSON, nullable=False)
    
    # Store aggregated emotions as JSON
    emotions = Column(JSON, nullable=True)
    
    # Metadata
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # For tracking which API key was used
    api_key_hash = Column(String(64), nullable=True)
    
    def __repr__(self):
        return f"<SentimentAnalysis(keyword='{self.keyword}', total={self.total_data}, created={self.created_at})>"
    
    def to_dict(self):
        """Convert model to dictionary for API response"""
        total = self.total_data if self.total_data > 0 else 1  # Avoid division by zero
        
        return {
            "keyword": self.keyword,
            "summary": {
                "total_data": self.total_data,
                "positive": self.positive_count,
                "negative": self.negative_count,
                "neutral": self.neutral_count,
                "distribution_percentage": {
                    "positive": round((self.positive_count / total * 100), 2),
                    "negative": round((self.negative_count / total * 100), 2),
                    "neutral": round((self.neutral_count / total * 100), 2)
                },
                "average_metrics": {
                    "polarity": round(self.average_polarity, 4) if self.average_polarity else 0.0,
                    "confidence": round(self.average_confidence, 4) if self.average_confidence else 0.0,
                    "subjectivity": round(self.average_subjectivity, 4) if self.average_subjectivity else 0.0
                },
                "emotions": self.emotions if self.emotions else {}
            },
            "results": self.results,
            "cached_at": self.created_at.isoformat() if self.created_at else None
        }
