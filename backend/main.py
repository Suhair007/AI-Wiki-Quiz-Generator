from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
import json

from database import get_db, create_tables, Quiz
from models import QuizCreateRequest, QuizResponse, QuizHistoryItem, ErrorResponse
from scraper import scrape_wikipedia
from llm_quiz_generator import generate_quiz

app = FastAPI(
    title="AI Wiki Quiz Generator",
    description="Generate educational quizzes from Wikipedia articles using AI",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_event():
    create_tables()

@app.get("/")
async def root():
    return {"message": "AI Wiki Quiz Generator API", "version": "1.0.0"}

@app.post("/generate_quiz", response_model=QuizResponse)
async def create_quiz(
    request: QuizCreateRequest,
    db: Session = Depends(get_db)
):
    try:
        existing_quiz = db.query(Quiz).filter(Quiz.url == request.url).first()
        if existing_quiz:
            quiz_data = existing_quiz.to_dict()
            return QuizResponse(**quiz_data)
        
        title, content = scrape_wikipedia(request.url)
        quiz_data = generate_quiz(title, content)
        
        db_quiz = Quiz.from_quiz_data(
            url=request.url,
            title=title,
            scraped_content=content,
            quiz_data=quiz_data
        )
        
        db.add(db_quiz)
        db.commit()
        db.refresh(db_quiz)
        
        response_data = db_quiz.to_dict()
        return QuizResponse(**response_data)
        
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to generate quiz: {str(e)}"
        )

@app.get("/history", response_model=List[QuizHistoryItem])
async def get_quiz_history(db: Session = Depends(get_db)):
    try:
        quizzes = db.query(Quiz).order_by(Quiz.date_generated.desc()).all()
        
        history_items = []
        for quiz in quizzes:
            history_items.append(QuizHistoryItem(
                id=quiz.id,
                url=quiz.url,
                title=quiz.title,
                date_generated=quiz.date_generated
            ))
        
        return history_items
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to fetch quiz history: {str(e)}"
        )

@app.get("/quiz/{quiz_id}", response_model=QuizResponse)
async def get_quiz_by_id(quiz_id: int, db: Session = Depends(get_db)):
    try:
        quiz = db.query(Quiz).filter(Quiz.id == quiz_id).first()
        
        if not quiz:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Quiz with ID {quiz_id} not found"
            )
        
        quiz_data = quiz.to_dict()
        return QuizResponse(**quiz_data)
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to fetch quiz: {str(e)}"
        )

@app.get("/health")
async def health_check():
    return {"status": "healthy", "message": "API is running"}

@app.exception_handler(404)
async def not_found_handler(request, exc):
    return {"error": "Not found", "detail": "The requested resource was not found"}

@app.exception_handler(500)
async def internal_error_handler(request, exc):
    return {"error": "Internal server error", "detail": "An unexpected error occurred"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
