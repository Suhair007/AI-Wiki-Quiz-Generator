import os
from typing import Dict, Any
from langchain_groq import ChatGroq
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from dotenv import load_dotenv
from models import QuizOutput

load_dotenv()

class QuizGenerator:
    def __init__(self):
        self.api_key = os.getenv("GROQ_API_KEY")
        if not self.api_key:
            raise ValueError("GROQ_API_KEY not found in environment variables")
        
        self.llm = ChatGroq(
            model="llama-3.1-8b-instant",
            groq_api_key=self.api_key,
            temperature=0.7
        )
        
        self.parser = JsonOutputParser(pydantic_object=QuizOutput)
        self.prompt = PromptTemplate(
            template="""You are an expert quiz generator. Create a comprehensive quiz based on the Wikipedia article content provided.

Article Title: {title}
Article Content: {content}

Generate exactly 5 multiple-choice questions that test understanding of the article content. Each question should have:
- A clear, well-formulated question
- Exactly 4 answer options (A, B, C, D)
- One correct answer
- An appropriate difficulty level (easy, medium, or hard)
- A brief explanation for the correct answer

Also provide:
- A concise summary of the article (2-3 sentences)
- Key entities: people, organizations, and locations mentioned
- Main sections/topics covered
- Related topics and concepts

Return your response as valid JSON in the following format:
{{
  "title": "Article Title",
  "summary": "Brief summary of the article",
  "key_entities": {{
    "people": ["Person 1", "Person 2"],
    "organizations": ["Org 1", "Org 2"],
    "locations": ["Location 1", "Location 2"]
  }},
  "sections": ["Section 1", "Section 2"],
  "quiz": [
    {{
      "question": "Question text?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "answer": "Correct answer",
      "difficulty": "easy",
      "explanation": "Why this is correct"
    }}
  ],
  "related_topics": ["Topic 1", "Topic 2"]
}}

Make sure the quiz questions are educational, accurate, and cover different aspects of the article content.""",
            input_variables=["title", "content"]
        )
        
        # Create the chain
        self.chain = self.prompt | self.llm | self.parser
    
    def generate_quiz(self, title: str, content: str) -> Dict[str, Any]:
        try:
            if len(content) > 8000:
                content = content[:8000] + "..."
            
            result = self.chain.invoke({
                "title": title,
                "content": content
            })
            
            return result
            
        except Exception as e:
            raise ValueError(f"Failed to generate quiz: {str(e)}")

def generate_quiz(title: str, content: str) -> Dict[str, Any]:
    generator = QuizGenerator()
    return generator.generate_quiz(title, content)
