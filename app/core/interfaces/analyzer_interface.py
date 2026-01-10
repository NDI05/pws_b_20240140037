"""
Base interface for sentiment analyzers.
Implements Protocol pattern for clean architecture.
"""
from typing import Protocol, Dict, Any
from abc import abstractmethod

class SentimentAnalyzer(Protocol):
    """
    Protocol defining the interface for all sentiment analyzers.
    Ensures consistency across different sentiment analysis implementations.
    """
    
    @abstractmethod
    def analyze(self, text: str) -> Dict[str, Any]:
        """
        Analyze sentiment of the given text.
        
        Args:
            text: Input text to analyze
            
        Returns:
            Dictionary containing sentiment analysis results
        """
        pass
    
    @abstractmethod
    def get_name(self) -> str:
        """Return the name of this analyzer"""
        pass
