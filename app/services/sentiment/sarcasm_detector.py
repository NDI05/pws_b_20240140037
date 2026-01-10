"""
Sarcasm Detection using Transformer Model
Detects sarcasm and irony in text
Model: cardiffnlp/twitter-roberta-base-irony
"""
from transformers import pipeline
from typing import Dict, Any
import logging

logger = logging.getLogger(__name__)

class SarcasmDetector:
    """
    Detects sarcasm and irony in text using RoBERTa model.
    Can adjust sentiment polarity when sarcasm is detected.
    """
    
    def __init__(self):
        try:
            model_name = "cardiffnlp/twitter-roberta-base-irony"
            
            logger.info(f"Loading sarcasm detection model: {model_name}")
            
            self.classifier = pipeline(
                "text-classification",
                model=model_name,
                device=-1  # CPU
            )
            
            logger.info("Sarcasm detector initialized successfully")
            
        except Exception as e:
            logger.error(f"Failed to initialize sarcasm detector: {str(e)}")
            raise
    
    def detect_sarcasm(self, text: str) -> Dict[str, Any]:
        """
        Detect if text contains sarcasm/irony.
        
        Returns:
            {
                'is_sarcastic': bool,
                'confidence': float,
                'label': str
            }
        """
        if not text or not text.strip():
            return {
                'is_sarcastic': False,
                'confidence': 0.0,
                'label': 'not_irony'
            }
        
        try:
            result = self.classifier(text[:512])[0]
            
            is_sarcastic = result['label'].lower() in ['irony', 'sarcasm']
            confidence = result['score']
            
            return {
                'is_sarcastic': is_sarcastic,
                'confidence': round(confidence, 4),
                'label': result['label']
            }
            
        except Exception as e:
            logger.error(f"Sarcasm detection error: {str(e)}")
            return {
                'is_sarcastic': False,
                'confidence': 0.0,
                'label': 'error'
            }
    
    def adjust_sentiment_for_sarcasm(
        self,
        text: str,
        sentiment: Dict[str, Any],
        threshold: float = 0.7
    ) -> Dict[str, Any]:
        """
        Adjust sentiment if sarcasm is detected with high confidence.
        
        Args:
            text: Original text
            sentiment: Sentiment analysis result
            threshold: Confidence threshold for sarcasm adjustment
            
        Returns:
            Adjusted sentiment dict with sarcasm info
        """
        sarcasm = self.detect_sarcasm(text)
        
        # Add sarcasm info to sentiment
        sentiment['sarcasm_detected'] = sarcasm
        
        # Reverse sentiment if high-confidence sarcasm
        if sarcasm['is_sarcastic'] and sarcasm['confidence'] > threshold:
            original_label = sentiment.get('label', 'neutral')
            
            if original_label == 'positive':
                sentiment['label'] = 'negative'
                sentiment['polarity'] = -abs(sentiment.get('polarity', 0))
                sentiment['adjusted_for_sarcasm'] = True
                logger.info(f"Reversed sentiment due to sarcasm: positive → negative")
                
            elif original_label == 'negative':
                sentiment['label'] = 'positive'
                sentiment['polarity'] = abs(sentiment.get('polarity', 0))
                sentiment['adjusted_for_sarcasm'] = True
                logger.info(f"Reversed sentiment due to sarcasm: negative → positive")
        
        return sentiment
    
    def get_name(self) -> str:
        return "SarcasmDetector"
