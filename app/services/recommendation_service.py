from app.core.database import get_database
from ai.transformer.inference import InferenceEngine
from ai.gemini_client import gemini_client
import numpy as np

inference_engine = InferenceEngine()

class RecommendationService:
    async def get_recommendations(self, user_id: str, limit: int = 5):
        db = get_database()

        user = await db.users.find_one({"id": user_id})
        if not user:
            from bson import ObjectId
            try:
                user = await db.users.find_one({"_id": ObjectId(user_id)})
            except:
                pass

        if not user:
            return []

        cursor = db.ratings.find({"user_id": user_id, "rating": {"$gte": 4}})
        ratings = await cursor.to_list(length=100)
        liked_book_ids = [r["book_id"] for r in ratings]

        target_vector = None
        explanation_context = []

        if not liked_book_ids:
            # Fallback
            cursor = db.books.find({}).sort("average_rating", -1).limit(limit)
            books = await cursor.to_list(length=limit)
            return self._format_books(books)

        liked_books_cursor = db.books.find({"_id": {"$in": [self._to_oid(bid) for bid in liked_book_ids]}})
        liked_books = await liked_books_cursor.to_list(length=100)
        vectors = [b.get("embedding") for b in liked_books if b.get("embedding")]

        if vectors:
            target_vector = np.mean(vectors, axis=0).tolist()
            explanation_context = [b["title"] for b in liked_books[:3]]
        else:
             return []

        all_books_cursor = db.books.find({"_id": {"$nin": [self._to_oid(bid) for bid in liked_book_ids]}})
        candidate_books = await all_books_cursor.to_list(length=1000)
        valid_candidates = [b for b in candidate_books if b.get("embedding")]
        candidate_vectors = [b["embedding"] for b in valid_candidates]

        if not candidate_vectors:
             return []

        scores = inference_engine.compute_similarity(target_vector, candidate_vectors)
        scored_books = sorted(zip(valid_candidates, scores), key=lambda x: x[1], reverse=True)
        top_books = scored_books[:limit]

        results = []
        for book, score in top_books:
            explanation = ""
            if len(results) == 0:
                explanation = await gemini_client.explain_recommendation(book["title"], explanation_context)

            b_dict = self._format_book(book)
            b_dict["match_score"] = float(score)
            b_dict["ai_explanation"] = explanation
            results.append(b_dict)
        return results

    def _to_oid(self, id_str):
        from bson import ObjectId
        try:
            return ObjectId(id_str)
        except:
            return id_str

    def _format_book(self, book_data):
        book_data["id"] = str(book_data["_id"])
        return book_data

    def _format_books(self, books):
        return [self._format_book(b) for b in books]

recommendation_service = RecommendationService()
