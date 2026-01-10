from transformers import AutoModelForSequenceClassification, AutoTokenizer, pipeline
import torch
from typing import Dict, Any
import logging

logger = logging.getLogger(__name__)

class TransformerSentimentAnalyzer:
    def __init__(self):
        try:
            model_name = "cardiffnlp/twitter-roberta-base-sentiment-latest"
            logger.info(f"Loading transformer model: {model_name}")
            
            self.classifier = pipeline(
                "sentiment-analysis",
                model=model_name,
                tokenizer=model_name,
                device=-1
            )
            
            self.label_mapping = {
                'negative': 'negative',
                'neutral': 'neutral',
                'positive': 'positive',
                'LABEL_0': 'negative',
                'LABEL_1': 'neutral',
                'LABEL_2': 'positive'
            }
            
            logger.info("Transformer sentiment analyzer initialized successfully")
            
        except Exception as e:
            logger.error(f"Failed to initialize transformer model: {str(e)}")
            raise
    
    def analyze(self, text: str) -> Dict[str, Any]:
        if not text or not text.strip():
            return self._empty_result()
        
        try:
            result = self.classifier(text[:512])[0]
            raw_label = result['label'].lower()
            label = self.label_mapping.get(raw_label, 'neutral')
            confidence = result['score']
            
            if label == 'positive':
                polarity = confidence
            elif label == 'negative':
                polarity = -confidence
            else:
                polarity = 0.0
            
            return {
                'label': label,
                'confidence': round(confidence, 4),
                'polarity': round(polarity, 4),
                'model': 'transformer_roberta',
                'raw_scores': result
            }
            
        except Exception as e:
            logger.error(f"Transformer analysis error: {str(e)}")
            return self._empty_result()
    
    def _empty_result(self) -> Dict[str, Any]:
        return {
            'label': 'neutral',
            'confidence': 0.0,
            'polarity': 0.0,
            'model': 'transformer_roberta'
        }
    
    def get_name(self) -> str:
        return "TransformerRoBERTa"
