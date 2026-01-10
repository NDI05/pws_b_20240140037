"""
Marketing Insights Generator
Generates actionable insights for digital marketing teams
"""
from typing import Dict, List, Any
import logging

logger = logging.getLogger(__name__)

class MarketingInsightsGenerator:
    """
    Generates marketing insights from sentiment and aspect analysis.
    Provides SWOT-style analysis and actionable recommendations.
    """
    
    def __init__(self):
        logger.info("Marketing Insights Generator initialized")
    
    def generate_insights(
        self,
        overall_sentiment: Dict[str, Any],
        aspect_analysis: Dict[str, Dict[str, Any]],
        emotion_data: Dict[str, float],
        total_mentions: int
    ) -> Dict[str, Any]:
        """
        Generate comprehensive marketing insights.
        
        Returns:
            {
                'strengths': [...],
                'weaknesses': [...],
                'opportunities': [...],
                'threats': [...],
                'recommendations': [...],
                'executive_summary': str
            }
        """
        strengths = []
        weaknesses = []
        opportunities = []
        threats = []
        recommendations = []
        
        # Analyze overall sentiment
        sentiment_label = overall_sentiment.get('label', 'neutral')
        sentiment_polarity = overall_sentiment.get('polarity', 0)
        
        if sentiment_label == 'positive':
            strengths.append(f"Strong positive sentiment ({sentiment_polarity:.2f}) across {total_mentions} mentions")
        elif sentiment_label == 'negative':
            weaknesses.append(f"Negative sentiment detected ({sentiment_polarity:.2f}) - requires immediate attention")
            recommendations.append("Implement sentiment monitoring and response strategy")
        
        # Analyze aspects
        for aspect, data in aspect_analysis.items():
            polarity = data.get('average_polarity', 0)
            mentions = data.get('total_mentions', 0)
            label = data.get('label', 'neutral')
            
            if label == 'positive' and mentions > 3:
                strengths.append(f"{aspect.capitalize()}: Highly praised ({polarity:.2f}, {mentions} mentions)")
                opportunities.append(f"Leverage {aspect} strength in marketing campaigns")
            
            elif label == 'negative' and mentions > 2:
                weaknesses.append(f"{aspect.capitalize()}: Negative feedback ({polarity:.2f}, {mentions} mentions)")
                threats.append(f"Negative {aspect} perception may impact brand reputation")
                recommendations.append(f"Address {aspect} concerns in product/service improvements")
        
        # Analyze emotions
        dominant_emotions = sorted(emotion_data.items(), key=lambda x: x[1], reverse=True)[:2]
        
        for emotion, score in dominant_emotions:
            if score > 0.3:
                if emotion == 'joy':
                    strengths.append(f"High joy emotion ({score:.2f}) indicates customer satisfaction")
                elif emotion == 'anger':
                    threats.append(f"Anger detected ({score:.2f}) - potential PR risk")
                    recommendations.append("Implement customer service escalation protocol")
                elif emotion == 'fear':
                    opportunities.append(f"Address customer concerns to build trust")
        
        # Generate executive summary
        executive_summary = self._generate_executive_summary(
            sentiment_label,
            sentiment_polarity,
            total_mentions,
            aspect_analysis,
            dominant_emotions
        )
        
        return {
            'strengths': strengths if strengths else ["No significant strengths detected"],
            'weaknesses': weaknesses if weaknesses else ["No significant weaknesses detected"],
            'opportunities': opportunities if opportunities else ["Monitor for emerging opportunities"],
            'threats': threats if threats else ["No immediate threats detected"],
            'recommendations': recommendations if recommendations else ["Continue monitoring sentiment trends"],
            'executive_summary': executive_summary
        }
    
    def _generate_executive_summary(
        self,
        sentiment_label: str,
        sentiment_polarity: float,
        total_mentions: int,
        aspect_analysis: Dict[str, Dict[str, Any]],
        dominant_emotions: List[tuple]
    ) -> str:
        """Generate concise executive summary"""
        
        # Sentiment overview
        sentiment_desc = {
            'positive': 'positive',
            'negative': 'negative',
            'neutral': 'mixed'
        }.get(sentiment_label, 'neutral')
        
        summary = f"Analysis of {total_mentions} mentions reveals {sentiment_desc} sentiment "
        summary += f"(polarity: {sentiment_polarity:.2f}). "
        
        # Top aspects
        if aspect_analysis:
            top_positive = [a for a, d in aspect_analysis.items() if d.get('label') == 'positive']
            top_negative = [a for a, d in aspect_analysis.items() if d.get('label') == 'negative']
            
            if top_positive:
                summary += f"Strengths in {', '.join(top_positive[:2])}. "
            if top_negative:
                summary += f"Concerns about {', '.join(top_negative[:2])}. "
        
        # Emotion insight
        if dominant_emotions and dominant_emotions[0][1] > 0.2:
            emotion_name = dominant_emotions[0][0]
            summary += f"Dominant emotion: {emotion_name}."
        
        return summary
    
    def calculate_sentiment_distribution(
        self,
        results: List[Dict[str, Any]]
    ) -> Dict[str, Any]:
        """
        Calculate sentiment distribution for visualization.
        
        Returns:
            {
                'distribution': {'positive': %, 'negative': %, 'neutral': %},
                'polarity_range': {'min': float, 'max': float, 'avg': float},
                'confidence_avg': float
            }
        """
        if not results:
            return {
                'distribution': {'positive': 0, 'negative': 0, 'neutral': 0},
                'polarity_range': {'min': 0, 'max': 0, 'avg': 0},
                'confidence_avg': 0
            }
        
        labels = [r.get('sentiment', 'neutral') for r in results]
        polarities = [r.get('confidence_score', 0) for r in results]
        
        total = len(labels)
        distribution = {
            'positive': round((labels.count('positive') / total) * 100, 2),
            'negative': round((labels.count('negative') / total) * 100, 2),
            'neutral': round((labels.count('neutral') / total) * 100, 2)
        }
        
        polarity_range = {
            'min': round(min(polarities), 4),
            'max': round(max(polarities), 4),
            'avg': round(sum(polarities) / len(polarities), 4)
        }
        
        return {
            'distribution': distribution,
            'polarity_range': polarity_range,
            'confidence_avg': polarity_range['avg']
        }
