from sqlalchemy import create_engine, Column, Integer, String, Text, DateTime
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from datetime import datetime, timezone
import os
import json
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://user:password@localhost/quiz_db")

engine = create_engine(
    DATABASE_URL, 
    echo=True,
    pool_pre_ping=True,
    pool_recycle=300,
    pool_timeout=20,
    max_overflow=0
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

class Quiz(Base):
    __tablename__ = "quizzes"

    id = Column(Integer, primary_key=True, index=True)
    url = Column(String(500), unique=True, nullable=False, index=True)
    title = Column(String(300), nullable=False)
    date_generated = Column(DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)
    scraped_content = Column(Text, nullable=False)
    full_quiz_data = Column(Text, nullable=False)

    def __repr__(self):
        return f"<Quiz(id={self.id}, title='{self.title}', url='{self.url}')>"
    
    def to_dict(self):
        quiz_data = json.loads(self.full_quiz_data) if self.full_quiz_data else {}
        return {
            "id": self.id,
            "url": self.url,
            "title": self.title,
            "date_generated": self.date_generated,
            "summary": quiz_data.get("summary", ""),
            "key_entities": quiz_data.get("key_entities", {}),
            "sections": quiz_data.get("sections", []),
            "quiz": quiz_data.get("quiz", []),
            "related_topics": quiz_data.get("related_topics", [])
        }
    
    @classmethod
    def from_quiz_data(cls, url: str, title: str, scraped_content: str, quiz_data: dict):
        return cls(
            url=url,
            title=title,
            scraped_content=scraped_content,
            full_quiz_data=json.dumps(quiz_data)
        )

def create_tables():
    Base.metadata.create_all(bind=engine)

def test_connection():
    try:
        with engine.connect() as connection:
            from sqlalchemy import text
            result = connection.execute(text("SELECT 1"))
            print("Database connection successful!")
            return True
    except Exception as e:
        print(f"Database connection failed: {e}")
        return False
