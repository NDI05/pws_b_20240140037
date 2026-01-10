"""
TextBlob Sentiment Analyzer
Provides polarity and subjectivity analysis
"""
from textblob import TextBlob
from typing import Dict, Any
import logging

logger = logging.getLogger(__name__)

class TextBlobAnalyzer:
    """
    TextBlob analyzer for sentiment polarity and subjectivity.
    Good for general text analysis with subjectivity detection.
    """
    
    def __init__(self):
        logger.info("TextBlob Sentiment Analyzer initialized")
    
    def analyze(self, text: str) -> Dict[str, Any]:
        """
        Analyze sentiment using TextBlob.
        
        Returns:
            {
                'polarity': float (-1 to 1),
                'subjectivity': float (0 to 1),
                'label': str ('positive', 'negative', 'neutral')
            }
        """
        if not text or not text.strip():
            return self._empty_result()
        
        try:
            blob = TextBlob(text)
            polarity = blob.sentiment.polarity
            subjectivity = blob.sentiment.subjectivity
            
            # Determine label
            if polarity > 0.1:
                label = "positive"
            elif polarity < -0.1:
                label = "negative"
            else:
                label = "neutral"
            
            return {
                'polarity': polarity,
                'subjectivity': subjectivity,
                'label': label,
                'confidence': abs(polarity)
            }
        except Exception as e:
            logger.error(f"TextBlob analysis error: {str(e)}")
            return self._empty_result()
    
    def _empty_result(self) -> Dict[str, Any]:
        """Return empty result for invalid input"""
        return {
            'polarity': 0.0,
            'subjectivity': 0.5,
            'label': 'neutral',
            'confidence': 0.0
        }
    
    def get_name(self) -> str:
        return "TextBlob"
