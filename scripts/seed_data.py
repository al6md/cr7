import asyncio
import os
import sys
import random
from datetime import datetime
from motor.motor_asyncio import AsyncIOMotorClient
from passlib.context import CryptContext
from dotenv import load_dotenv

# Append parent directory to path so we can import app modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
load_dotenv()

MONGODB_URL = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
DB_NAME = os.getenv("DB_NAME", "ai_book_recommender")

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

SAMPLE_BOOKS = [
    {
        "title": "Deep Learning with Python",
        "author": "François Chollet",
        "description": "Deep learning is applicable to a wide range of artificial intelligence problems, such as computer vision, natural language processing, and speech recognition.",
        "genres": ["AI", "Technology", "Programming", "Data Science"],
        "language": "en"
    },
    {
        "title": "Clean Code",
        "author": "Robert C. Martin",
        "description": "Even bad code can function. But if code isn't clean, it can bring a development organization to its knees.",
        "genres": ["Programming", "Software Engineering", "Technology"],
        "language": "en"
    },
    {
        "title": "Introduction to Algorithms",
        "author": "Thomas H. Cormen",
        "description": "This title covers a broad range of algorithms in depth, yet makes their design and analysis accessible to all levels of readers.",
        "genres": ["Algorithms", "Computer Science", "Math"],
        "language": "en"
    },
    {
        "title": "مقدمة في الذكاء الاصطناعي",
        "author": "د. علي محمد",
        "description": "كتاب شامل يشرح أساسيات الذكاء الاصطناعي وتعلم الآلة باللغة العربية مع أمثلة عملية.",
        "genres": ["AI", "Arabic", "Technology"],
        "language": "ar"
    }
]

async def seed():
    print("Connecting to MongoDB...")
    client = AsyncIOMotorClient(MONGODB_URL)
    db = client[DB_NAME]

    print("Dropping existing collections...")
    await db.books.drop()
    await db.users.drop()
    await db.ratings.drop()

    print("Seeding Books...")
    books = []
    for b in SAMPLE_BOOKS:
        b["created_at"] = datetime.utcnow()
        b["average_rating"] = round(random.uniform(3.0, 5.0), 1)
        books.append(b)

    result_books = await db.books.insert_many(books)
    print(f"Inserted {len(result_books.inserted_ids)} books.")

    client.close()

if __name__ == "__main__":
    asyncio.run(seed())
