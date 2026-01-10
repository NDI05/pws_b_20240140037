"""
Advanced Analysis Service with Multi-Model Sentiment & Marketing Insights
Refactored for clean architecture and powerful digital marketing outputs
ENTERPRISE EDITION with Transformer Models
MULTI-SOURCE: Mastodon + Product Hunt + Bluesky
"""
from app.services.mastodon_service import MastodonService
from app.services.producthunt_service import ProductHuntService
from app.services.bluesky_service import BlueskyService
from app.utils.translatorEngine_utils import translate_to_english
from app.utils.textCleaner_utils import clean_social_text
from app.services.sentiment.enterprise_ensemble import EnterpriseEnsembleAnalyzer
from app.services.aspect.aspect_extractor import EnhancedAspectExtractor
from app.services.aspect.aspect_sentiment import AspectSentimentAnalyzer
from app.services.insights.insight_generator import MarketingInsightsGenerator
from app.models.sentiment_analysis import SentimentAnalysis
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from typing import Dict, Any, List
import re
import hashlib
import logging

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class AnalysisService:
    """
    Orchestrator for comprehensive market sentiment analysis.
    Coordinates multiple analyzers and generates marketing insights.
    ENTERPRISE EDITION with Transformer Models (92%+ accuracy)
    MULTI-SOURCE: Mastodon + Product Hunt + Bluesky
    """
    
    def __init__(self):
        # Initialize all data sources
        self.mastodon = MastodonService()
        
        # Initialize Product Hunt (optional - graceful fallback)
        try:
            self.producthunt = ProductHuntService()
            logger.info("Product Hunt service initialized")
        except Exception as e:
            logger.warning(f"Product Hunt not available: {str(e)}")
            self.producthunt = None
        
        # Initialize Bluesky (optional - graceful fallback)
        try:
            self.bluesky = BlueskyService()
            logger.info("Bluesky service initialized")
        except Exception as e:
            logger.warning(f"Bluesky not available: {str(e)}")
            self.bluesky = None
        
        # Initialize analyzers
        self.sentiment_analyzer = EnterpriseEnsembleAnalyzer()  # UPGRADED to Enterprise
        self.aspect_extractor = EnhancedAspectExtractor()
        self.aspect_sentiment = AspectSentimentAnalyzer()
        self.insights_generator = MarketingInsightsGenerator()
        
        logger.info("Advanced Analysis Service initialized with Enterprise Ensemble (Transformers) + Multi-Source")
    
    def _is_cache_valid(self, cached_record: SentimentAnalysis) -> bool:
        """Check if cached record is less than 24 hours old"""
        if not cached_record or not cached_record.created_at:
            return False
        
        cache_age = datetime.now() - cached_record.created_at.replace(tzinfo=None)
        is_valid = cache_age < timedelta(hours=24)
        
        logger.info(f"Cache for '{cached_record.keyword}': age={cache_age}, valid={is_valid}")
        return is_valid
    
    def _fetch_social_data(self, keyword: str) -> List[Dict[str, Any]]:
        """
        Fetch data from multiple sources: Mastodon, Product Hunt, Bluesky.
        Combines all sources for comprehensive sentiment analysis.
        """
        all_data = []
        
        # Source 1: Mastodon (always available)
        try:
            mastodon_data = self.mastodon.search_keyword(keyword, limit=100)
            logger.info(f"Fetched {len(mastodon_data)} items from Mastodon")
            all_data.extend(mastodon_data)
        except Exception as e:
            logger.error(f"Mastodon fetch error: {str(e)}")
        
        # Source 2: Product Hunt (optional)
        if self.producthunt:
            try:
                ph_data = self.producthunt.search_products(keyword, limit=20)
                logger.info(f"Fetched {len(ph_data)} items from Product Hunt")
                all_data.extend(ph_data)
            except Exception as e:
                logger.warning(f"Product Hunt fetch error: {str(e)}")
        
        # Source 3: Bluesky (optional)
        if self.bluesky:
            try:
                bluesky_data = self.bluesky.search_posts(keyword, limit=50)
                logger.info(f"Fetched {len(bluesky_data)} items from Bluesky")
                all_data.extend(bluesky_data)
            except Exception as e:
                logger.warning(f"Bluesky fetch error: {str(e)}")
        
        logger.info(f"Total data fetched from all sources: {len(all_data)}")
        return all_data
    
    def _get_cached_analysis(self, db: Session, keyword: str) -> SentimentAnalysis:
        """Retrieve cached analysis from database"""
        return db.query(SentimentAnalysis)\
            .filter(SentimentAnalysis.keyword == keyword.lower())\
            .order_by(SentimentAnalysis.created_at.desc())\
            .first()
    
    def _process_single_text(self, item: Dict[str, Any]) -> Dict[str, Any]:
        """
        Process a single text item through the analysis pipeline.
        
        Returns comprehensive analysis including sentiment, emotions, and aspects.
        """
        try:
            # Clean HTML tags
            clean_raw = re.sub(r'<.*?>', '', item["content"])
            
            # Translate to English
            translated = translate_to_english(clean_raw)
            
            # Clean text
            final_text = clean_social_text(translated)
            
            if not final_text or len(final_text.strip()) < 3:
                return None
            
            # Advanced sentiment analysis (ENTERPRISE ENSEMBLE with Transformers)
            sentiment_result = self.sentiment_analyzer.analyze(final_text)
            
            # Extract primary sentiment
            primary = sentiment_result['primary_sentiment']
            
            # Extract aspects with context
            aspect_contexts = self.aspect_extractor.extract_aspects_with_context(final_text)
            
            # Analyze sentiment for each aspect
            aspect_sentiments = self.aspect_sentiment.analyze_aspect_sentiment(aspect_contexts)
            
            # Simple aspect list for backward compatibility
            aspects = list(aspect_contexts.keys())
            
            return {
                "author": item["author"],
                "url": item["url"],
                "original_text": item["content"],
                "translated_text": final_text,
                
                # Enhanced sentiment data (from Enterprise Ensemble)
                "sentiment": primary['label'],
                "confidence_score": primary['polarity'],
                "sentiment_details": {
                    "polarity": primary['polarity'],
                    "confidence": primary['confidence'],
                    "subjectivity": primary.get('subjectivity', 0.5)
                },
                
                # Emotion data (from Transformer)
                "emotions": sentiment_result['emotions'],
                "dominant_emotion": sentiment_result['dominant_emotion'],
                
                # Language & Sarcasm info
                "language": sentiment_result.get('language', {}),
                "sarcasm": sentiment_result.get('sarcasm', {}),
                
                # Aspect data
                "aspects": aspects,
                "aspect_sentiments": aspect_sentiments,
                
                # Model results for transparency
                "model_results": sentiment_result.get('model_comparison', {})
            }
        except Exception as e:
            logger.error(f"Error processing text: {str(e)}")
            return None
    
    def _calculate_summary(self, results: List[Dict[str, Any]]) -> Dict[str, Any]:
        """Calculate comprehensive summary statistics"""
        total = len(results)
        
        # Basic sentiment distribution
        positive = len([x for x in results if x["sentiment"] == "positive"])
        negative = len([x for x in results if x["sentiment"] == "negative"])
        neutral = len([x for x in results if x["sentiment"] == "neutral"])
        
        # Average metrics
        avg_polarity = sum(r['sentiment_details']['polarity'] for r in results) / total if total > 0 else 0
        avg_confidence = sum(r['sentiment_details']['confidence'] for r in results) / total if total > 0 else 0
        avg_subjectivity = sum(r['sentiment_details']['subjectivity'] for r in results) / total if total > 0 else 0
        
        # Aggregate emotions (handle all possible emotions from transformer)
        emotion_totals = {
            'joy': 0, 'anger': 0, 'surprise': 0, 'sadness': 0, 'fear': 0,
            'disgust': 0, 'neutral': 0  # Added for transformer compatibility
        }
        for result in results:
            emotions = result.get('emotions', {})
            for emotion, score in emotions.items():
                if emotion in emotion_totals:
                    emotion_totals[emotion] += score
                else:
                    # Handle any unexpected emotions
                    emotion_totals[emotion] = emotion_totals.get(emotion, 0) + score
        
        # Average emotions
        avg_emotions = {k: round(v / total, 4) if total > 0 else 0 for k, v in emotion_totals.items()}
        
        return {
            "total_data": total,
            "positive": positive,
            "negative": negative,
            "neutral": neutral,
            "distribution_percentage": {
                "positive": round((positive / total * 100), 2) if total > 0 else 0,
                "negative": round((negative / total * 100), 2) if total > 0 else 0,
                "neutral": round((neutral / total * 100), 2) if total > 0 else 0
            },
            "average_metrics": {
                "polarity": round(avg_polarity, 4),
                "confidence": round(avg_confidence, 4),
                "subjectivity": round(avg_subjectivity, 4)
            },
            "emotions": avg_emotions
        }
    
    def _generate_marketing_insights(
        self,
        summary: Dict[str, Any],
        results: List[Dict[str, Any]]
    ) -> Dict[str, Any]:
        """Generate marketing insights from analysis results"""
        
        # Aggregate aspect sentiments
        aspect_analysis = self.aspect_sentiment.aggregate_aspect_sentiments(results)
        
        # Calculate aspect frequency
        all_texts = [r['translated_text'] for r in results]
        aspect_frequency = self.aspect_extractor.get_aspect_frequency(all_texts)
        
        # Generate insights
        insights = self.insights_generator.generate_insights(
            overall_sentiment=summary['average_metrics'],
            aspect_analysis=aspect_analysis,
            emotion_data=summary['emotions'],
            total_mentions=summary['total_data']
        )
        
        return {
            "aspect_analysis": aspect_analysis,
            "aspect_frequency": aspect_frequency,
            "insights": insights
        }
    
    def _save_to_cache(
        self,
        db: Session,
        keyword: str,
        results: list,
        summary: dict,
        api_key: str = None
    ) -> SentimentAnalysis:
        """Save analysis results to database cache"""
        try:
            api_key_hash = hashlib.sha256(api_key.encode()).hexdigest() if api_key else None
            
            # Extract average metrics
            avg_metrics = summary.get("average_metrics", {})
            emotions = summary.get("emotions", {})
            
            new_record = SentimentAnalysis(
                keyword=keyword.lower(),
                total_data=summary["total_data"],
                positive_count=summary["positive"],
                negative_count=summary["negative"],
                neutral_count=summary["neutral"],
                average_polarity=avg_metrics.get("polarity", 0.0),
                average_confidence=avg_metrics.get("confidence", 0.0),
                average_subjectivity=avg_metrics.get("subjectivity", 0.0),
                emotions=emotions,
                results=results,
                api_key_hash=api_key_hash
            )
            
            db.add(new_record)
            db.commit()
            db.refresh(new_record)
            
            logger.info(f"Saved analysis for '{keyword}' to database (ID: {new_record.id})")
            return new_record
            
        except Exception as e:
            db.rollback()
            logger.error(f"Failed to save cache: {str(e)}")
            raise
    
    async def process_market_sentiment(
        self,
        keyword: str,
        db: Session,
        api_key: str = None
    ) -> Dict[str, Any]:
        """
        Main processing function with advanced sentiment analysis.
        Returns comprehensive marketing insights.
        """
        try:
            # Check cache first
            cached = self._get_cached_analysis(db, keyword)
            
            if cached and self._is_cache_valid(cached):
                logger.info(f"Returning cached data for '{keyword}'")
                cached_data = cached.to_dict()
                
                # Generate insights from cached data if available
                if cached_data.get('results'):
                    marketing_insights = self._generate_marketing_insights(
                        cached_data['summary'],
                        cached_data['results']
                    )
                    cached_data['marketing_insights'] = marketing_insights
                
                return cached_data
            
            # Cache miss or expired - fetch fresh data from ALL sources
            logger.info(f"Cache miss/expired for '{keyword}' - fetching from ALL sources")
            
            raw_data = self._fetch_social_data(keyword)
            if not raw_data:
                logger.warning(f"No data found for keyword '{keyword}'")
                return None
            
            # Process all items through advanced pipeline
            results = []
            for item in raw_data:
                processed = self._process_single_text(item)
                if processed:
                    results.append(processed)
            
            if not results:
                logger.warning(f"No valid results after processing for '{keyword}'")
                return None
            
            # Calculate comprehensive summary
            summary = self._calculate_summary(results)
            
            # Generate marketing insights
            marketing_insights = self._generate_marketing_insights(summary, results)
            
            # Save to database cache
            cached_record = self._save_to_cache(db, keyword, results, summary, api_key)
            
            # Build response
            response = cached_record.to_dict()
            response['marketing_insights'] = marketing_insights
            
            return response
            
        except Exception as e:
            logger.error(f"Error in process_market_sentiment: {str(e)}")
            raise