from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

class SentimentSummary(BaseModel):
    total_data: int
    positive: int
    negative: int
    neutral: int
    distribution_percentage: Optional[Dict[str, float]] = None
    average_metrics: Optional[Dict[str, float]] = None
    emotions: Optional[Dict[str, float]] = None

class SentimentDetails(BaseModel):
    polarity: float
    confidence: float
    subjectivity: float

class AnalysisResult(BaseModel):
    author: str
    url: Optional[str] = Field(None, alias="link")
    original_text: Optional[str] = None
    translated_text: Optional[str] = Field(None, alias="cleaned_text")
    sentiment: Optional[str] = None
    confidence_score: Optional[float] = None
    
    # Enhanced fields
    sentiment_details: Optional[SentimentDetails] = None
    emotions: Optional[Dict[str, float]] = None
    dominant_emotion: Optional[str] = None
    aspects: Optional[List[str]] = None
    aspect_sentiments: Optional[Dict[str, Any]] = None
    model_results: Optional[Dict[str, Any]] = None
    
    class Config:
        populate_by_name = True

class AspectAnalysis(BaseModel):
    average_polarity: float
    label: str
    total_mentions: int
    key_phrases: List[str]

class MarketingInsights(BaseModel):
    strengths: List[str]
    weaknesses: List[str]
    opportunities: List[str]
    threats: List[str]
    recommendations: List[str]
    executive_summary: str

class MarketingInsightsData(BaseModel):
    aspect_analysis: Dict[str, AspectAnalysis]
    aspect_frequency: Dict[str, int]
    insights: MarketingInsights

class FinalResponse(BaseModel):
    keyword: str
    summary: SentimentSummary
    results: List[AnalysisResult]
    cached_at: Optional[str] = None
    marketing_insights: Optional[MarketingInsightsData] = None