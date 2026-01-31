from fastapi import APIRouter, Depends
from typing import List
from app.api.deps import get_current_user
from app.schemas.user import User
from app.services.recommendation_service import recommendation_service

router = APIRouter(prefix="/recommend", tags=["Recommendation"])

@router.post("/", response_model=List[dict])
async def get_recommendations(
    limit: int = 5,
    current_user: User = Depends(get_current_user)
):
    recommendations = await recommendation_service.get_recommendations(current_user.id, limit)
    return recommendations
