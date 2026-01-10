"""
Aspect-Level Sentiment Analysis
Analyzes sentiment for each detected aspect
"""
from typing import Dict, List, Any
from app.services.sentiment.ensemble_analyzer import EnsembleSentimentAnalyzer
import logging

logger = logging.getLogger(__name__)

class AspectSentimentAnalyzer:
    """
    Analyzes sentiment for each aspect mentioned in text.
    Provides aspect-level insights for marketing decisions.
    """
    
    def __init__(self):
        self.sentiment_analyzer = EnsembleSentimentAnalyzer()
        logger.info("Aspect Sentiment Analyzer initialized")
    
    def analyze_aspect_sentiment(
        self,
        aspect_contexts: Dict[str, List[str]]
    ) -> Dict[str, Dict[str, Any]]:
        """
        Analyze sentiment for each aspect based on its context.
        
        Args:
            aspect_contexts: Dictionary mapping aspects to context phrases
            
        Returns:
            Dictionary mapping aspects to sentiment analysis results
        """
        aspect_sentiments = {}
        
        for aspect, contexts in aspect_contexts.items():
            if not contexts:
                continue
            
            # Analyze sentiment for each context
            context_sentiments = []
            for context in contexts:
                sentiment = self.sentiment_analyzer.analyze(context)
                context_sentiments.append(sentiment['overall_sentiment']['polarity'])
            
            # Aggregate sentiment for this aspect
            avg_polarity = sum(context_sentiments) / len(context_sentiments)
            
            # Determine label
            if avg_polarity >= 0.05:
                label = "positive"
            elif avg_polarity <= -0.05:
                label = "negative"
            else:
                label = "neutral"
            
            aspect_sentiments[aspect] = {
                'polarity': round(avg_polarity, 4),
                'label': label,
                'mentions': len(contexts),
                'sample_phrases': contexts[:3]  # Top 3 examples
            }
        
        return aspect_sentiments
    
    def aggregate_aspect_sentiments(
        self,
        results: List[Dict[str, Any]]
    ) -> Dict[str, Dict[str, Any]]:
        """
        Aggregate aspect sentiments across multiple results.
        
        Args:
            results: List of analysis results with aspect sentiments
            
        Returns:
            Aggregated aspect sentiment data
        """
        aspect_data = {}
        
        for result in results:
            aspect_sentiments = result.get('aspect_sentiments', {})
            
            for aspect, data in aspect_sentiments.items():
                if aspect not in aspect_data:
                    aspect_data[aspect] = {
                        'polarities': [],
                        'mentions': 0,
                        'phrases': []
                    }
                
                aspect_data[aspect]['polarities'].append(data['polarity'])
                aspect_data[aspect]['mentions'] += data['mentions']
                aspect_data[aspect]['phrases'].extend(data.get('sample_phrases', []))
        
        # Calculate aggregates
        aggregated = {}
        for aspect, data in aspect_data.items():
            avg_polarity = sum(data['polarities']) / len(data['polarities'])
            
            if avg_polarity >= 0.05:
                label = "positive"
            elif avg_polarity <= -0.05:
                label = "negative"
            else:
                label = "neutral"
            
            aggregated[aspect] = {
                'average_polarity': round(avg_polarity, 4),
                'label': label,
                'total_mentions': data['mentions'],
                'key_phrases': data['phrases'][:5]  # Top 5 phrases
            }
        
        return aggregated
