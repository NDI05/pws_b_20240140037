from pydantic import BaseModel, Field
from typing import Dict, Optional


class TextAnalysisRequest(BaseModel):
    text: str = Field(..., min_length=1, max_length=5000)
    source: Optional[str] = Field(default="api")

    class Config:
        json_schema_extra = {
            "example": {
                "text": "I absolutely love this product! It's amazing!",
                "source": "review"
            }
        }


class TextAnalysisResponse(BaseModel):
    text: str
    sentiment: str
    confidence: float = Field(..., ge=0, le=1)
    emotions: Dict[str, float]
    dominant_emotion: str
    source: Optional[str] = None

    class Config:
        json_schema_extra = {
            "example": {
                "text": "I absolutely love this product! It's amazing!",
                "sentiment": "positive",
                "confidence": 0.98,
                "emotions": {
                    "joy": 0.95,
                    "surprise": 0.03,
                    "neutral": 0.01,
                    "anger": 0.0,
                    "disgust": 0.0,
                    "fear": 0.0,
                    "sadness": 0.01
                },
                "dominant_emotion": "joy",
                "source": "review"
            }
        }
