from pydantic import BaseModel, Field
from typing import Optional, List

class BookBase(BaseModel):
    title: str
    author: str
    description: str
    genres: List[str] = []
    cover_image: Optional[str] = None
    language: str = "en"

class BookCreate(BookBase):
    pass

class Book(BookBase):
    id: str
    average_rating: float = 0.0

    class Config:
        from_attributes = True

class RatingCreate(BaseModel):
    book_id: str
    rating: int = Field(..., ge=1, le=5)
    review: Optional[str] = None
