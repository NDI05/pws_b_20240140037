"""
Bluesky Service
Fetches posts from Bluesky (AT Protocol) social network
"""
from atproto import Client
from typing import List, Dict, Any
import logging
from app.core.config import settings

logger = logging.getLogger(__name__)

class BlueskyService:
    """
    Service for fetching data from Bluesky social network.
    Uses AT Protocol (atproto) library.
    """
    
    def __init__(self):
        self.client = None
        self.handle = settings.BLUESKY_HANDLE
        self.password = settings.BLUESKY_PASSWORD
        logger.info("Bluesky Service initialized")
    
    def _login(self):
        """Login to Bluesky if not already logged in"""
        if self.client is None:
            try:
                self.client = Client()
                self.client.login(self.handle, self.password)
                logger.info(f"Logged in to Bluesky as {self.handle}")
            except Exception as e:
                logger.error(f"Failed to login to Bluesky: {str(e)}")
                raise
    
    def search_posts(self, keyword: str, limit: int = 50) -> List[Dict[str, Any]]:
        """
        Search for posts on Bluesky.
        
        Args:
            keyword: Search term
            limit: Maximum number of results
            
        Returns:
            List of posts
        """
        try:
            self._login()
            
            # Search posts using AT Protocol
            response = self.client.app.bsky.feed.search_posts({
                'q': keyword,
                'limit': limit
            })
            
            results = []
            for post in response.posts:
                # Extract post data
                author = post.author.handle if hasattr(post.author, 'handle') else 'unknown'
                content = post.record.text if hasattr(post.record, 'text') else ''
                
                # Get post URL
                post_uri = post.uri if hasattr(post, 'uri') else ''
                post_url = f"https://bsky.app/profile/{author}/post/{post_uri.split('/')[-1]}" if post_uri else ''
                
                results.append({
                    'author': author,
                    'content': content,
                    'url': post_url,
                    'source': 'bluesky',
                    'created_at': post.record.created_at if hasattr(post.record, 'created_at') else None
                })
            
            logger.info(f"Fetched {len(results)} posts from Bluesky for '{keyword}'")
            return results
            
        except Exception as e:
            logger.error(f"Error fetching from Bluesky: {str(e)}")
            return []
    
    def get_name(self) -> str:
        return "Bluesky"
