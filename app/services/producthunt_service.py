"""
Product Hunt Service
Fetches product data and comments from Product Hunt API
"""
import requests
from typing import List, Dict, Any
import logging
from app.core.config import settings

logger = logging.getLogger(__name__)

class ProductHuntService:
    """
    Service for fetching data from Product Hunt API.
    Uses GraphQL API to get products and comments.
    """
    
    def __init__(self):
        self.api_url = "https://api.producthunt.com/v2/api/graphql"
        self.token = settings.PRODUCT_HUNT_TOKEN
        self.headers = {
            "Authorization": f"Bearer {self.token}",
            "Content-Type": "application/json"
        }
        logger.info("Product Hunt Service initialized")
    
    def search_products(self, keyword: str, limit: int = 20) -> List[Dict[str, Any]]:
        """
        Search for products on Product Hunt.
        
        Args:
            keyword: Search term
            limit: Maximum number of results
            
        Returns:
            List of products with comments
        """
        try:
            # GraphQL query to search products
            query = """
            query($query: String!) {
              posts(order: VOTES, postedAfter: "2023-01-01", first: 20) {
                edges {
                  node {
                    id
                    name
                    tagline
                    description
                    votesCount
                    commentsCount
                    url
                    createdAt
                    comments(first: 10) {
                      edges {
                        node {
                          body
                          user {
                            name
                            username
                          }
                          createdAt
                        }
                      }
                    }
                  }
                }
              }
            }
            """
            
            variables = {"query": keyword}
            
            response = requests.post(
                self.api_url,
                json={"query": query, "variables": variables},
                headers=self.headers,
                timeout=10
            )
            
            if response.status_code != 200:
                logger.error(f"Product Hunt API error: {response.status_code}")
                return []
            
            data = response.json()
            
            if 'errors' in data:
                logger.error(f"GraphQL errors: {data['errors']}")
                return []
            
            products = data.get('data', {}).get('posts', {}).get('edges', [])
            
            # Transform to our format
            results = []
            for edge in products[:limit]:
                product = edge['node']
                
                # Add product info as a post
                results.append({
                    'author': 'Product Hunt',
                    'content': f"{product['name']}: {product['tagline']}. {product.get('description', '')}",
                    'url': product['url'],
                    'source': 'producthunt',
                    'votes': product['votesCount']
                })
                
                # Add comments
                for comment_edge in product.get('comments', {}).get('edges', []):
                    comment = comment_edge['node']
                    results.append({
                        'author': comment['user']['username'],
                        'content': comment['body'],
                        'url': product['url'],
                        'source': 'producthunt_comment'
                    })
            
            logger.info(f"Fetched {len(results)} items from Product Hunt for '{keyword}'")
            return results
            
        except Exception as e:
            logger.error(f"Error fetching from Product Hunt: {str(e)}")
            return []
    
    def get_name(self) -> str:
        return "ProductHunt"
