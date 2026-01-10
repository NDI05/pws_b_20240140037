"""
Seed script to create initial test data
Creates test users with API keys for immediate testing
"""
import sys
import os
from pathlib import Path

# Add parent directory to path
sys.path.insert(0, str(Path(__file__).parent))

from app.core.database import SessionLocal, init_db
from app.models.user import User, UserRole
from app.models.api_key import APIKey
from passlib.context import CryptContext
import logging

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def seed_database():
    """Create test users and API keys"""
    db = SessionLocal()
    
    try:
        # Initialize database tables
        init_db()
        logger.info("Database initialized")
        
        # Check if admin already exists
        existing_admin = db.query(User).filter(User.email == "admin@sentiment.api").first()
        if existing_admin:
            logger.info("Admin user already exists, skipping seed")
            return
        
        # Create Admin User
        admin_user = User(
            email="admin@sentiment.api",
            password_hash=get_password_hash("admin123"),
            full_name="Admin User",
            company="SentimentAPI",
            role=UserRole.ADMIN,
            is_active=True
        )
        db.add(admin_user)
        db.flush()
        
        # Create Admin API Key
        admin_key = APIKey.generate_key()
        admin_api_key = APIKey(
            user_id=admin_user.id,
            key=admin_key,
            name="Admin Test Key",
            key_prefix=admin_key[:8],
            usage_limit=10000,
            is_active=True
        )
        db.add(admin_api_key)
        
        # Create Test User
        test_user = User(
            email="test@example.com",
            password_hash=get_password_hash("test123"),
            full_name="Test User",
            company="TestCorp",
            role=UserRole.USER,
            is_active=True
        )
        db.add(test_user)
        db.flush()
        
        # Create Test User API Key
        test_key = APIKey.generate_key()
        test_api_key = APIKey(
            user_id=test_user.id,
            key=test_key,
            name="Test Key",
            key_prefix=test_key[:8],
            usage_limit=1000,
            is_active=True
        )
        db.add(test_api_key)
        
        db.commit()
        
        # Print credentials for easy access
        print("\n" + "="*60)
        print("🎉 SEEDING COMPLETE - TEST CREDENTIALS")
        print("="*60)
        print("\n📧 ADMIN USER:")
        print(f"   Email: admin@sentiment.api")
        print(f"   Password: admin123")
        print(f"   API Key: {admin_key}")
        print("\n📧 TEST USER:")
        print(f"   Email: test@example.com")
        print(f"   Password: test123")
        print(f"   API Key: {test_key}")
        print("\n🔗 ACCESS:")
        print(f"   Frontend: http://localhost:3000")
        print(f"   Backend: http://localhost:8000")
        print(f"   API Docs: http://localhost:8000/docs")
        print("\n💡 QUICK TEST:")
        print(f'   curl -H "X-API-KEY: {test_key}" "http://localhost:8000/api/v1/analyze?keyword=bitcoin"')
        print("="*60 + "\n")
        
        logger.info("Test data seeded successfully")
        
    except Exception as e:
        logger.error(f"Error seeding database: {e}")
        db.rollback()
        raise
    finally:
        db.close()

if __name__ == "__main__":
    seed_database()
