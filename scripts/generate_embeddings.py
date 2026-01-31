import asyncio
import os
import sys
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

# Append parent directory to path
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
load_dotenv()

from ai.transformer.embeddings import generate_batch_embeddings

MONGODB_URL = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
DB_NAME = os.getenv("DB_NAME", "ai_book_recommender")

async def generate_vectors():
    print("Connecting to MongoDB...")
    client = AsyncIOMotorClient(MONGODB_URL)
    db = client[DB_NAME]

    print("Fetching books...")
    cursor = db.books.find({})
    books = await cursor.to_list(length=1000)

    if not books:
        print("No books found. Run seed_data.py first.")
        client.close()
        return

    print(f"Generating embeddings for {len(books)} books...")

    # Create text representation for embedding
    texts = []
    for b in books:
        # Combine title, description, and genres
        text = f"{b.get('title', '')}. {b.get('description', '')}. {', '.join(b.get('genres', []))}"
        texts.append(text)

    embeddings = generate_batch_embeddings(texts)

    print("Updating database...")
    update_count = 0
    for book, vector in zip(books, embeddings):
        await db.books.update_one(
            {"_id": book["_id"]},
            {"$set": {"embedding": vector}}
        )
        update_count += 1

    print(f"Updated {update_count} books with embeddings.")
    client.close()

if __name__ == "__main__":
    asyncio.run(generate_vectors())
