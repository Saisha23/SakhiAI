"""
FastAPI application for SakhiAI health triage system.
Provides REST API endpoints for symptom analysis.
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Optional
import json
from datetime import datetime

from triage import create_triage_result


# ============ Request/Response Models ============

class SymptomInput(BaseModel):
    """Symptom data structure."""
    name: str = Field(..., description="Symptom name")
    severity: str = Field(..., description="Severity level: serious, moderate, or mild")
    
    class Config:
        json_schema_extra = {
            "example": {
                "name": "Severe headache",
                "severity": "serious"
            }
        }


class TriageRequest(BaseModel):
    """Request model for triage analysis."""
    language: str = Field(
        default="en",
        description="Language code: en, hi, ta, bn"
    )
    is_pregnant: Optional[bool] = Field(
        default=None,
        description="Whether patient is pregnant"
    )
    selected_symptoms: List[SymptomInput] = Field(
        ...,
        description="List of selected symptoms"
    )
    additional_notes: Optional[str] = Field(
        default="",
        description="Free text additional information from patient"
    )
    
    class Config:
        json_schema_extra = {
            "example": {
                "language": "en",
                "is_pregnant": False,
                "selected_symptoms": [
                    {"name": "Severe headache", "severity": "serious"},
                    {"name": "Vision problems", "severity": "serious"}
                ],
                "additional_notes": "Experiencing symptoms for 2 days"
            }
        }


class PossibleCondition(BaseModel):
    """Possible medical condition."""
    name: str
    description: str
    urgency: str


class TriageResponse(BaseModel):
    """Response model for triage analysis."""
    urgency: str = Field(..., description="Urgency level: urgent, moderate, or normal")
    score: int = Field(..., description="Calculated symptom score")
    summary: str = Field(..., description="Summary explanation")
    why: str = Field(..., description="Detailed scoring explanation")
    recommendations: List[str] = Field(..., description="Recommended actions")
    possible_conditions: List[PossibleCondition] = Field(..., description="Possible conditions")
    when_to_see_doctor: str = Field(..., description="Doctor visit guidance")
    preventive_screenings: List[str] = Field(..., description="Preventive care recommendations")
    
    class Config:
        json_schema_extra = {
            "example": {
                "urgency": "urgent",
                "score": 8,
                "summary": "Your symptoms require immediate medical attention...",
                "why": "You reported serious symptoms...",
                "recommendations": [
                    "Go to the nearest emergency room immediately"
                ],
                "possible_conditions": [
                    {
                        "name": "Preeclampsia",
                        "description": "High blood pressure during pregnancy",
                        "urgency": "urgent"
                    }
                ],
                "when_to_see_doctor": "Seek immediate emergency care",
                "preventive_screenings": [
                    "Regular prenatal check-ups",
                    "Blood pressure monitoring"
                ]
            }
        }


class ErrorResponse(BaseModel):
    """Error response model."""
    error: str = Field(..., description="Error message")
    details: Optional[str] = Field(None, description="Additional error details")


# ============ FastAPI App Setup ============

app = FastAPI(
    title="SakhiAI Triage API",
    description="Health symptom triage system for women",
    version="1.0",
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_url="/openapi.json"
)

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify allowed origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ============ Routes ============

@app.get("/", tags=["Health"])
def root():
    """Root endpoint - API is running."""
    return {
        "status": "running",
        "name": "SakhiAI Triage API",
        "version": "1.0",
        "endpoints": {
            "docs": "/docs",
            "redoc": "/redoc",
            "triage": "/analyze"
        }
    }


@app.get("/health", tags=["Health"])
def health_check():
    """Health check endpoint."""
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat()
    }


@app.post(
    "/analyze",
    response_model=TriageResponse,
    tags=["Triage"],
    summary="Analyze symptoms and return triage result",
    responses={
        200: {"description": "Successful triage analysis"},
        400: {"description": "Invalid input", "model": ErrorResponse},
        500: {"description": "Server error", "model": ErrorResponse}
    }
)
def analyze_symptoms(request: TriageRequest) -> TriageResponse:
    """
    Analyze patient symptoms and return triage assessment.
    
    This endpoint performs deterministic, explainable triage analysis based on:
    - Symptom severity scoring
    - Red flag detection
    - Pregnancy-specific considerations
    - Condition mapping
    
    Args:
        request: TriageRequest with symptoms and patient info
    
    Returns:
        TriageResponse with urgency, recommendations, and conditions
    
    Raises:
        HTTPException: If input validation fails or analysis fails
    """
    try:
        # Validate language
        valid_languages = ['en', 'hi', 'ta', 'bn']
        if request.language not in valid_languages:
            raise HTTPException(
                status_code=400,
                detail=f"Invalid language. Must be one of: {', '.join(valid_languages)}"
            )
        
        # Validate symptoms
        if not request.selected_symptoms:
            raise HTTPException(
                status_code=400,
                detail="At least one symptom must be provided"
            )
        
        for symptom in request.selected_symptoms:
            valid_severities = ['serious', 'moderate', 'mild']
            if symptom.severity.lower() not in valid_severities:
                raise HTTPException(
                    status_code=400,
                    detail=f"Invalid severity '{symptom.severity}'. Must be: {', '.join(valid_severities)}"
                )
        
        # Perform triage analysis
        result = create_triage_result(
            language=request.language,
            is_pregnant=request.is_pregnant,
            selected_symptoms=[
                {
                    "name": symptom.name,
                    "severity": symptom.severity.lower()
                }
                for symptom in request.selected_symptoms
            ],
            additional_notes=request.additional_notes or ""
        )
        
        # Convert to response model
        return TriageResponse(
            urgency=result["urgency"],
            score=result["score"],
            summary=result["summary"],
            why=result["why"],
            recommendations=result["recommendations"],
            possible_conditions=[
                PossibleCondition(**condition)
                for condition in result["possible_conditions"]
            ],
            when_to_see_doctor=result["when_to_see_doctor"],
            preventive_screenings=result["preventive_screenings"]
        )
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Triage analysis failed: {str(e)}"
        )


@app.post("/analyze-json", tags=["Triage"])
def analyze_json(request_json: dict):
    """
    Alternative endpoint accepting raw JSON.
    Useful for direct JSON parsing.
    
    Args:
        request_json: Raw JSON request
    
    Returns:
        Triage result as JSON
    """
    try:
        request = TriageRequest(**request_json)
        return analyze_symptoms(request)
    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid request: {str(e)}"
        )


# ============ Error Handlers ============

@app.exception_handler(HTTPException)
async def http_exception_handler(request, exc):
    """Custom HTTP exception handler."""
    return {
        "error": exc.detail if isinstance(exc.detail, str) else "An error occurred",
        "status_code": exc.status_code
    }


@app.exception_handler(ValueError)
async def value_error_handler(request, exc):
    """Handle validation errors."""
    return {
        "error": "Invalid input",
        "details": str(exc)
    }


# ============ Startup/Shutdown ============

@app.on_event("startup")
async def startup_event():
    """Run on application startup."""
    print("SakhiAI Triage API starting up...")


@app.on_event("shutdown")
async def shutdown_event():
    """Run on application shutdown."""
    print("SakhiAI Triage API shutting down...")


# ============ Run Application ============

if __name__ == "__main__":
    import uvicorn
    
    # Run development server
    uvicorn.run(
        app,
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
