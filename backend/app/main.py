"""
MediCare AI - FastAPI Main Application
Entry point for the backend server with LangChain integration
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.routes import health, analysis, research
from app.routes import symptoms  # ✅ NEW

# Create FastAPI app
app = FastAPI(
    title="MediCare AI Backend",
    description="Medical AI Assistant API  🏥 - Powered by LangChain",
    version="2.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",   # React app
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# Include routers
app.include_router(health.router)
app.include_router(analysis.router)
app.include_router(research.router)
app.include_router(symptoms.router)  # ✅ NEW

@app.get("/")
async def root():
    return {
        "message": "Welcome to MediCare AI Backend 🏥",
        "version": "2.0.0",
        "powered_by": "LangChain + Google Gemini",
        "docs": "/docs",
        "status": "running"
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host=settings.host,
        port=settings.port,
        reload=True
    )