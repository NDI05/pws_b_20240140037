"""
Basic Emotion Analyzer (Legacy - Fallback Only)
NOTE: This is kept for backward compatibility but should not be used.
Use TransformerEmotionAnalyzer for production.
"""
from typing import Dict, Any
import logging

logger = logging.getLogger(__name__)

class EmotionAnalyzer:
    """
    Legacy emotion analyzer - kept for backward compatibility.
    Returns empty emotions to avoid text2emotion emoji errors.
    Use TransformerEmotionAnalyzer instead.
    """
    
    def __init__(self):
        logger.info("Emotion Analyzer initialized (legacy mode - returns empty emotions)")
    
    def analyze(self, text: str) -> Dict[str, Any]:
        """
        Returns empty emotions (legacy fallback).
        Use TransformerEmotionAnalyzer for actual emotion detection.
        """
        return self._empty_result()
    
    def _empty_result(self) -> Dict[str, Any]:
        """Return empty result"""
        return {
            'emotions': {
                'joy': 0.0,
                'anger': 0.0,
                'surprise': 0.0,
                'sadness': 0.0,
                'fear': 0.0
            },
            'dominant_emotion': 'neutral',
            'emotion_score': 0.0
        }
    
    def get_name(self) -> str:
        return "EmotionAnalyzer_Legacy"
