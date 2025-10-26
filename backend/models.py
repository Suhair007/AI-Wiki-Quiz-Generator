from pydantic import BaseModel, Field
from typing import List, Dict, Optional
from datetime import datetime
from enum import Enum

class DifficultyLevel(str, Enum):
    """Enum for quiz question difficulty levels"""
    EASY = "easy"
    MEDIUM = "medium"
    HARD = "hard"

class KeyEntities(BaseModel):
    """Model for key entities extracted from the article"""
    people: List[str] = Field(default_factory=list, description="List of people mentioned in the article")
    organizations: List[str] = Field(default_factory=list, description="List of organizations mentioned in the article")
    locations: List[str] = Field(default_factory=list, description="List of locations mentioned in the article")

class QuizQuestion(BaseModel):
    """Model for individual quiz questions"""
    question: str = Field(..., description="The quiz question text")
    options: List[str] = Field(..., min_items=4, max_items=4, description="Four answer options")
    answer: str = Field(..., description="The correct answer")
    difficulty: DifficultyLevel = Field(..., description="Difficulty level of the question")
    explanation: str = Field(..., description="Explanation for the correct answer")

class QuizOutput(BaseModel):
    """Model for the complete quiz output from LLM"""
    title: str = Field(..., description="Title of the Wikipedia article")
    summary: str = Field(..., description="Summary of the article content")
    key_entities: KeyEntities = Field(..., description="Key entities extracted from the article")
    sections: List[str] = Field(..., description="Main sections of the article")
    quiz: List[QuizQuestion] = Field(..., min_items=5, max_items=5, description="Exactly 5 quiz questions")
    related_topics: List[str] = Field(..., description="Related topics and concepts")

class QuizCreateRequest(BaseModel):
    """Model for quiz generation request"""
    url: str = Field(..., description="Wikipedia article URL")

class QuizResponse(BaseModel):
    """Model for quiz response from API"""
    id: int = Field(..., description="Unique quiz ID")
    url: str = Field(..., description="Wikipedia article URL")
    title: str = Field(..., description="Article title")
    summary: str = Field(..., description="Article summary")
    key_entities: KeyEntities = Field(..., description="Key entities")
    sections: List[str] = Field(..., description="Article sections")
    quiz: List[QuizQuestion] = Field(..., description="Quiz questions")
    related_topics: List[str] = Field(..., description="Related topics")
    date_generated: datetime = Field(..., description="When the quiz was generated")

class QuizHistoryItem(BaseModel):
    """Model for quiz history list items"""
    id: int = Field(..., description="Unique quiz ID")
    url: str = Field(..., description="Wikipedia article URL")
    title: str = Field(..., description="Article title")
    date_generated: datetime = Field(..., description="When the quiz was generated")

class ErrorResponse(BaseModel):
    """Model for error responses"""
    error: str = Field(..., description="Error message")
    detail: Optional[str] = Field(None, description="Additional error details")
