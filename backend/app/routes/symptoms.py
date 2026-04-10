from fastapi import APIRouter
from app.models.schemas import SymptomRequest
from app.services.symptoms_service import analyze_symptoms_chat

router = APIRouter(prefix="/symptoms", tags=["Symptoms Analysis"])

@router.post("/chat")
def symptoms_chat(req: SymptomRequest):
    return analyze_symptoms_chat(req.symptoms)