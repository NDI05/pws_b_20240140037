"""
Language Detection Service
Automatically detects language of input text
"""
from langdetect import detect, detect_langs, LangDetectException
from typing import Dict, Any, List
import logging

logger = logging.getLogger(__name__)

class LanguageDetector:
    """
    Detects language of input text using langdetect library.
    Supports 55+ languages.
    """
    
    def __init__(self):
        logger.info("Language Detector initialized")
    
    def detect_language(self, text: str) -> Dict[str, Any]:
        """
        Detect language of text with confidence scores.
        
        Returns:
            {
                'language': str (ISO 639-1 code, e.g., 'en', 'es'),
                'confidence': float (0-1),
                'all_languages': List[tuple] (language, probability)
            }
        """
        if not text or len(text.strip()) < 10:
            # Default to English for very short texts
            return {
                'language': 'en',
                'confidence': 0.5,
                'all_languages': [('en', 0.5)]
            }
        
        try:
            # Get all language probabilities
            lang_probs = detect_langs(text)
            
            # Primary language
            primary = lang_probs[0]
            
            return {
                'language': primary.lang,
                'confidence': round(primary.prob, 4),
                'all_languages': [(l.lang, round(l.prob, 4)) for l in lang_probs[:3]]
            }
            
        except LangDetectException as e:
            logger.warning(f"Language detection failed: {str(e)}, defaulting to English")
            return {
                'language': 'en',
                'confidence': 0.5,
                'all_languages': [('en', 0.5)]
            }
    
    def is_english(self, text: str, threshold: float = 0.7) -> bool:
        """Check if text is in English with given confidence threshold"""
        result = self.detect_language(text)
        return result['language'] == 'en' and result['confidence'] >= threshold
    
    def get_name(self) -> str:
        return "LanguageDetector"
