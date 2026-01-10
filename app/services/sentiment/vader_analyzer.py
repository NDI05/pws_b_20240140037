"""
VADER Sentiment Analyzer
Optimized for social media text analysis
"""
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
from typing import Dict, Any
import logging

logger = logging.getLogger(__name__)

class VADERAnalyzer:
    """
    VADER (Valence Aware Dictionary and sEntiment Reasoner) analyzer.
    Specifically attuned to sentiments expressed in social media.
    """
    
    def __init__(self):
        self.analyzer = SentimentIntensityAnalyzer()
        logger.info("VADER Sentiment Analyzer initialized")
    
    def analyze(self, text: str) -> Dict[str, Any]:
        """
        Analyze sentiment using VADER.
        
        Returns:
            {
                'polarity': float (-1 to 1),
                'label': str ('positive', 'negative', 'neutral'),
                'scores': {
                    'positive': float,
                    'negative': float,
                    'neutral': float,
                    'compound': float
                }
            }
        """
        if not text or not text.strip():
            return self._empty_result()
        
        try:
            scores = self.analyzer.polarity_scores(text)
            compound = scores['compound']
            
            # Determine label based on compound score
            if compound >= 0.05:
                label = "positive"
            elif compound <= -0.05:
                label = "negative"
            else:
                label = "neutral"
            
            return {
                'polarity': compound,
                'label': label,
                'scores': {
                    'positive': scores['pos'],
                    'negative': scores['neg'],
                    'neutral': scores['neu'],
                    'compound': compound
                },
                'confidence': abs(compound)  # Higher absolute value = higher confidence
            }
        except Exception as e:
            logger.error(f"VADER analysis error: {str(e)}")
            return self._empty_result()
    
    def _empty_result(self) -> Dict[str, Any]:
        """Return empty result for invalid input"""
        return {
            'polarity': 0.0,
            'label': 'neutral',
            'scores': {
                'positive': 0.0,
                'negative': 0.0,
                'neutral': 1.0,
                'compound': 0.0
            },
            'confidence': 0.0
        }
    
    def get_name(self) -> str:
        return "VADER"
