from transformers import pipeline
from typing import Dict, Any
import logging

logger = logging.getLogger(__name__)

class TransformerEmotionAnalyzer:
    def __init__(self):
        try:
            model_name = "j-hartmann/emotion-english-distilroberta-base"
            logger.info(f"Loading emotion model: {model_name}")
            
            self.classifier = pipeline(
                "text-classification",
                model=model_name,
                top_k=None,
                device=-1
            )
            
            logger.info("Transformer emotion analyzer initialized successfully")
            
        except Exception as e:
            logger.error(f"Failed to initialize emotion model: {str(e)}")
            raise
    
    def analyze(self, text: str) -> Dict[str, Any]:
        if not text or not text.strip():
            return self._empty_result()
        
        try:
            results = self.classifier(text[:512])[0]
            emotions = {r['label']: r['score'] for r in results}
            dominant_emotion = max(emotions, key=emotions.get)
            emotion_score = emotions[dominant_emotion]
            emotions = {k: round(v, 4) for k, v in emotions.items()}
            
            return {
                'emotions': emotions,
                'dominant_emotion': dominant_emotion,
                'emotion_score': round(emotion_score, 4),
                'model': 'transformer_distilroberta'
            }
            
        except Exception as e:
            logger.error(f"Emotion analysis error: {str(e)}")
            return self._empty_result()
    
    def _empty_result(self) -> Dict[str, Any]:
        return {
            'emotions': {
                'anger': 0.0,
                'disgust': 0.0,
                'fear': 0.0,
                'joy': 0.0,
                'neutral': 1.0,
                'sadness': 0.0,
                'surprise': 0.0
            },
            'dominant_emotion': 'neutral',
            'emotion_score': 1.0,
            'model': 'transformer_distilroberta'
        }
    
    def get_name(self) -> str:
        return "TransformerEmotion"
