"""
Ensemble Sentiment Analyzer
Combines multiple analyzers for robust sentiment detection
"""
from app.services.sentiment.vader_analyzer import VADERAnalyzer
from app.services.sentiment.textblob_analyzer import TextBlobAnalyzer
from app.services.sentiment.emotion_analyzer import EmotionAnalyzer
from typing import Dict, Any, List
import logging
import numpy as np

logger = logging.getLogger(__name__)

class EnsembleSentimentAnalyzer:
    """
    Ensemble analyzer combining VADER, TextBlob, and Emotion detection.
    Provides comprehensive sentiment analysis with high accuracy.
    """
    
    def __init__(self):
        self.vader = VADERAnalyzer()
        self.textblob = TextBlobAnalyzer()
        self.emotion = EmotionAnalyzer()
        logger.info("Ensemble Sentiment Analyzer initialized with 3 models")
    
    def analyze(self, text: str) -> Dict[str, Any]:
        """
        Perform comprehensive sentiment analysis using ensemble of models.
        
        Returns:
            {
                'overall_sentiment': {
                    'polarity': float,
                    'label': str,
                    'confidence': float,
                    'subjectivity': float
                },
                'emotions': {...},
                'model_results': {
                    'vader': {...},
                    'textblob': {...},
                    'emotion': {...}
                }
            }
        """
        if not text or not text.strip():
            return self._empty_result()
        
        try:
            # Get results from all analyzers
            vader_result = self.vader.analyze(text)
            textblob_result = self.textblob.analyze(text)
            emotion_result = self.emotion.analyze(text)
            
            # Ensemble polarity (weighted average)
            # VADER is weighted higher for social media text
            vader_polarity = vader_result['polarity']
            textblob_polarity = textblob_result['polarity']
            
            ensemble_polarity = (vader_polarity * 0.6) + (textblob_polarity * 0.4)
            
            # Determine ensemble label
            if ensemble_polarity >= 0.05:
                ensemble_label = "positive"
            elif ensemble_polarity <= -0.05:
                ensemble_label = "negative"
            else:
                ensemble_label = "neutral"
            
            # Calculate ensemble confidence
            # Higher when models agree
            vader_conf = vader_result.get('confidence', 0)
            textblob_conf = textblob_result.get('confidence', 0)
            
            # Agreement score (how similar are the polarities)
            agreement = 1 - abs(vader_polarity - textblob_polarity) / 2
            ensemble_confidence = (vader_conf + textblob_conf) / 2 * agreement
            
            return {
                'overall_sentiment': {
                    'polarity': round(ensemble_polarity, 4),
                    'label': ensemble_label,
                    'confidence': round(ensemble_confidence, 4),
                    'subjectivity': round(textblob_result['subjectivity'], 4)
                },
                'emotions': emotion_result['emotions'],
                'dominant_emotion': emotion_result['dominant_emotion'],
                'model_results': {
                    'vader': {
                        'polarity': vader_result['polarity'],
                        'label': vader_result['label'],
                        'scores': vader_result['scores']
                    },
                    'textblob': {
                        'polarity': textblob_result['polarity'],
                        'label': textblob_result['label'],
                        'subjectivity': textblob_result['subjectivity']
                    },
                    'emotion': emotion_result
                }
            }
        except Exception as e:
            logger.error(f"Ensemble analysis error: {str(e)}")
            return self._empty_result()
    
    def _empty_result(self) -> Dict[str, Any]:
        """Return empty result for invalid input"""
        return {
            'overall_sentiment': {
                'polarity': 0.0,
                'label': 'neutral',
                'confidence': 0.0,
                'subjectivity': 0.5
            },
            'emotions': {
                'joy': 0.0,
                'anger': 0.0,
                'surprise': 0.0,
                'sadness': 0.0,
                'fear': 0.0
            },
            'dominant_emotion': 'neutral',
            'model_results': {}
        }
    
    def get_name(self) -> str:
        return "Ensemble"
