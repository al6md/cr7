from fastapi import APIRouter, Depends, HTTPException
from typing import List, Optional
from app.core.database import get_database
from app.schemas.book import Book
from bson import ObjectId

router = APIRouter(prefix="/books", tags=["Books"])

@router.get("/", response_model=List[Book])
async def get_books(
    skip: int = 0,
    limit: int = 20,
    search: Optional[str] = None,
    genre: Optional[str] = None
):
    db = get_database()
    query = {}
    if search:
        query["$or"] = [
            {"title": {"$regex": search, "$options": "i"}},
            {"author": {"$regex": search, "$options": "i"}}
        ]
    if genre:
        query["genres"] = genre

    cursor = db.books.find(query).skip(skip).limit(limit)
    books = await cursor.to_list(length=limit)
    for book in books:
        book["id"] = str(book["_id"])
    return books

@router.get("/{book_id}", response_model=Book)
async def get_book(book_id: str):
    db = get_database()
    try:
        obj_id = ObjectId(book_id)
    except:
        raise HTTPException(status_code=400, detail="Invalid Book ID")
    book = await db.books.find_one({"_id": obj_id})
    if not book:
        raise HTTPException(status_code=404, detail="Book not found")
    book["id"] = str(book["_id"])
    return book
