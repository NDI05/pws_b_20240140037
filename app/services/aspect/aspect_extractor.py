"""
Enhanced Aspect-Based Sentiment Analysis (ABSA)
Uses NLP for intelligent aspect extraction with marketing focus
"""
from typing import List, Dict, Any, Tuple
import re
import logging
from collections import Counter

logger = logging.getLogger(__name__)

class EnhancedAspectExtractor:
    """
    Advanced aspect extraction for marketing analysis.
    Focuses on product, price, quality, service, brand, and support aspects.
    """
    
    def __init__(self):
        # Marketing-focused aspect keywords (expanded)
        self.aspect_keywords = {
            "product": [
                "product", "item", "goods", "merchandise", "model", "version",
                "feature", "features", "functionality", "design", "look", "appearance"
            ],
            "price": [
                "price", "cost", "expensive", "cheap", "affordable", "value",
                "money", "pricing", "budget", "worth", "overpriced", "underpriced",
                "discount", "deal", "sale", "promotion"
            ],
            "quality": [
                "quality", "build", "performance", "durability", "durable",
                "reliable", "reliability", "sturdy", "solid", "premium",
                "excellent", "superior", "inferior", "poor", "defective"
            ],
            "service": [
                "service", "support", "customer service", "help", "assistance",
                "response", "responsive", "helpful", "unhelpful", "rude",
                "professional", "friendly"
            ],
            "delivery": [
                "shipping", "delivery", "ship", "arrive", "arrived", "package",
                "packaging", "fast", "slow", "delayed", "on time", "late"
            ],
            "brand": [
                "brand", "company", "manufacturer", "reputation", "trust",
                "trustworthy", "reliable brand", "well-known", "popular"
            ],
            "usability": [
                "easy", "difficult", "simple", "complicated", "user-friendly",
                "intuitive", "confusing", "straightforward", "complex"
            ],
            "experience": [
                "experience", "satisfaction", "satisfied", "disappointed",
                "happy", "pleased", "frustrated", "annoyed", "delighted"
            ]
        }
        
        # Compile regex patterns for efficiency
        self.aspect_patterns = {}
        for aspect, keywords in self.aspect_keywords.items():
            # Create pattern that matches whole words
            pattern = r'\b(' + '|'.join(re.escape(kw) for kw in keywords) + r')\b'
            self.aspect_patterns[aspect] = re.compile(pattern, re.IGNORECASE)
        
        logger.info(f"Enhanced Aspect Extractor initialized with {len(self.aspect_keywords)} aspects")
    
    def extract_aspects(self, text: str) -> List[str]:
        """
        Extract aspects mentioned in text.
        
        Args:
            text: Input text to analyze
            
        Returns:
            List of detected aspects
        """
        if not text or not text.strip():
            return ["general"]
        
        text_lower = text.lower()
        detected_aspects = []
        
        for aspect, pattern in self.aspect_patterns.items():
            if pattern.search(text_lower):
                detected_aspects.append(aspect)
        
        return detected_aspects if detected_aspects else ["general"]
    
    def extract_aspects_with_context(self, text: str, window_size: int = 5) -> Dict[str, List[str]]:
        """
        Extract aspects with surrounding context (key phrases).
        
        Args:
            text: Input text
            window_size: Number of words to capture around aspect mention
            
        Returns:
            Dictionary mapping aspects to list of context phrases
        """
        if not text or not text.strip():
            return {"general": [text[:100]]}
        
        words = text.split()
        aspect_contexts = {}
        
        for aspect, pattern in self.aspect_patterns.items():
            contexts = []
            
            # Find all matches
            for match in pattern.finditer(text.lower()):
                # Get word position
                start_pos = match.start()
                
                # Find surrounding words
                word_start = max(0, len(text[:start_pos].split()) - window_size)
                word_end = min(len(words), len(text[:start_pos].split()) + window_size + 1)
                
                context = ' '.join(words[word_start:word_end])
                contexts.append(context)
            
            if contexts:
                aspect_contexts[aspect] = contexts
        
        return aspect_contexts if aspect_contexts else {"general": [text[:100]]}
    
    def get_aspect_frequency(self, texts: List[str]) -> Dict[str, int]:
        """
        Calculate aspect frequency across multiple texts.
        
        Args:
            texts: List of texts to analyze
            
        Returns:
            Dictionary mapping aspects to mention count
        """
        all_aspects = []
        
        for text in texts:
            aspects = self.extract_aspects(text)
            all_aspects.extend(aspects)
        
        return dict(Counter(all_aspects))
    
    def get_aspect_cooccurrence(self, texts: List[str]) -> Dict[Tuple[str, str], int]:
        """
        Find which aspects are mentioned together.
        
        Args:
            texts: List of texts to analyze
            
        Returns:
            Dictionary mapping aspect pairs to co-occurrence count
        """
        cooccurrences = Counter()
        
        for text in texts:
            aspects = self.extract_aspects(text)
            
            # Get unique pairs
            for i, aspect1 in enumerate(aspects):
                for aspect2 in aspects[i+1:]:
                    pair = tuple(sorted([aspect1, aspect2]))
                    cooccurrences[pair] += 1
        
        return dict(cooccurrences)
    
    def get_name(self) -> str:
        return "EnhancedABSA"
