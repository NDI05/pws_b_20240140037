from fastapi import APIRouter, Depends, Query, HTTPException, status, Request
from sqlalchemy.orm import Session
from app.auth.api_key import get_user_api_key
from app.core.database import get_db
from app.schemas.response_schema import WebResponse
from app.schemas.sentiment_schema import FinalResponse
from app.schemas.text_analysis_schema import TextAnalysisRequest, TextAnalysisResponse
from app.services.analys_service import AnalysisService
from app.services.sentiment.transformer_sentiment import TransformerSentimentAnalyzer
from app.services.sentiment.transformer_emotion import TransformerEmotionAnalyzer
from app.models import APIKey, UsageLog
from datetime import datetime
import time
import logging

from app.core.limiter import limiter

logger = logging.getLogger(__name__)
router = APIRouter()

_sentiment_analyzer = None
_emotion_analyzer = None

def get_sentiment_analyzer():
    global _sentiment_analyzer
    if _sentiment_analyzer is None:
        _sentiment_analyzer = TransformerSentimentAnalyzer()
    return _sentiment_analyzer

def get_emotion_analyzer():
    global _emotion_analyzer
    if _emotion_analyzer is None:
        _emotion_analyzer = TransformerEmotionAnalyzer()
    return _emotion_analyzer


@router.post("/sentiment/analyze", response_model=TextAnalysisResponse)
@limiter.limit("20/minute")
async def analyze_text(
    request: Request,
    body: TextAnalysisRequest,
    db: Session = Depends(get_db),
    api_key: APIKey = Depends(get_user_api_key)
):
    start_time = time.time()
    
    try:
        sentiment_analyzer = get_sentiment_analyzer()
        emotion_analyzer = get_emotion_analyzer()
        
        sentiment_result = sentiment_analyzer.analyze(body.text)
        emotion_result = emotion_analyzer.analyze(body.text)
        
        response_time = time.time() - start_time
        
        api_key.usage_count += 1
        api_key.last_used = datetime.now()
        
        log = UsageLog(
            user_id=api_key.user_id,
            api_key_id=api_key.id,
            endpoint="/api/v1/sentiment/analyze",
            method="POST",
            keyword=body.text[:50] if body.text else "",
            status_code=200,
            response_time=response_time,
            data_points=1,
            ip_address=request.client.host,
            user_agent=request.headers.get("user-agent")
        )
        
        db.add(log)
        db.commit()
        
        return TextAnalysisResponse(
            text=body.text,
            sentiment=sentiment_result['label'],
            confidence=sentiment_result['confidence'],
            emotions=emotion_result['emotions'],
            dominant_emotion=emotion_result['dominant_emotion'],
            source=body.source
        )
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in analyze_text endpoint: {str(e)}")
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An error occurred while processing your request: {str(e)}"
        )


@router.get("/analyze", response_model=WebResponse[FinalResponse])
@limiter.limit("10/minute")
async def analyze(
    request: Request,
    keyword: str = Query(..., min_length=3, description="Keyword to analyze sentiment for"),
    db: Session = Depends(get_db),
    api_key: APIKey = Depends(get_user_api_key)
):
    start_time = time.time()
    
    try:
        service = AnalysisService()
        data = await service.process_market_sentiment(keyword, db, api_key.key)
        
        response_time = time.time() - start_time
        
        api_key.usage_count += 1
        api_key.last_used = datetime.now()
        
        log = UsageLog(
            user_id=api_key.user_id,
            api_key_id=api_key.id,
            endpoint="/api/v1/analyze",
            method="GET",
            keyword=keyword,
            status_code=200,
            response_time=response_time,
            data_points=len(data.get("results", [])) if data else 0,
            ip_address=request.client.host,
            user_agent=request.headers.get("user-agent")
        )
        
        db.add(log)
        db.commit()
        
        if not data:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"No data found for keyword '{keyword}'"
            )
        
        return WebResponse(
            status="success",
            message=f"Analysis completed for '{keyword}'",
            data=data
        )
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in analyze endpoint: {str(e)}")
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An error occurred while processing your request: {str(e)}"
        )