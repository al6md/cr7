import google.generativeai as genai
from app.core.config import get_settings
import os

settings = get_settings()

class GeminiClient:
    def __init__(self):
        if settings.GEMINI_API_KEY:
            try:
                genai.configure(api_key=settings.GEMINI_API_KEY)
                self.model = genai.GenerativeModel('gemini-pro')
                self.available = True
            except:
                self.available = False
        else:
            self.available = False

    async def generate_content(self, prompt: str) -> str:
        if not self.available:
            return "Gemini API unavailable. Mock response."
        try:
            response = await self.model.generate_content_async(prompt)
            return response.text
        except Exception:
            return "Error generating content."

    async def summarize_book(self, title: str, author: str) -> str:
        prompt = f"Provide a concise summary (max 3 sentences) for the book '{title}' by {author}."
        return await self.generate_content(prompt)

    async def explain_recommendation(self, book_title: str, user_interests: list) -> str:
        interests_str = ", ".join(user_interests)
        prompt = (
            f"Explain why the book '{book_title}' is a good recommendation for a user "
            f"interested in: {interests_str}. Keep it engaging and under 50 words."
        )
        return await self.generate_content(prompt)

gemini_client = GeminiClient()
