import os
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from dotenv import load_dotenv
from app.api import auth, books, recommend, pages
from app.core.database import connect_to_mongo, close_mongo_connection

load_dotenv()

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup logic (Connect DB, Load Models)
    print("Startup: Loading Configuration...")
    await connect_to_mongo()
    yield
    # Shutdown logic
    print("Shutdown: Cleaning up...")
    await close_mongo_connection()

app = FastAPI(
    title="AI Book Recommender Platform",
    description="Advanced AI-powered book recommendation engine",
    version="1.0.0",
    lifespan=lifespan
)

# Mount static files
app.mount("/static", StaticFiles(directory="frontend/static"), name="static")

# Templates
templates = Jinja2Templates(directory="frontend/templates")

app.include_router(auth.router)
app.include_router(books.router)
app.include_router(recommend.router)
app.include_router(pages.router)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
