# AI Wiki Quiz Generator

A full-stack web application that generates educational quizzes from Wikipedia articles using AI. Built with React, FastAPI, and powered by Groq's LLM.

## 🚀 Features

- **AI-Powered Quiz Generation**: Generate 5 multiple-choice questions from any Wikipedia article
- **Smart Content Processing**: Automatically extracts key entities, sections, and related topics
- **Interactive Quiz Display**: Beautiful, responsive quiz interface with explanations
- **Quiz History**: View and manage previously generated quizzes
- **Real-time Generation**: Live progress indicators during quiz creation
- **Responsive Design**: Works perfectly on desktop and mobile devices

## 🛠️ Tech Stack

### Frontend
- **React 18** with Vite for fast development
- **Tailwind CSS** for beautiful, responsive styling
- **Axios** for API communication
- **Modern React Hooks** for state management

### Backend
- **FastAPI** for high-performance API
- **SQLAlchemy** with PostgreSQL for data persistence
- **LangChain-Groq** for AI-powered quiz generation
- **BeautifulSoup** for Wikipedia content scraping
- **Pydantic** for data validation

## 📦 Installation

### Prerequisites
- Python 3.8+
- Node.js 16+
- PostgreSQL database (or Neon cloud database)

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd AI-Wiki-Quiz-Generator
   ```

2. **Set up Python virtual environment**
   ```bash
   cd backend
   python -m venv venv
   
   # Windows
   venv\Scripts\activate
   
   # macOS/Linux
   source venv/bin/activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment variables**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` file with your credentials:
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   DATABASE_URL=postgresql://username:password@host:port/database
   DEBUG=True
   ```

5. **Start the backend server**
   ```bash
   python main.py
   ```
   
   The API will be available at `http://localhost:8000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   
   The app will be available at `http://localhost:3000`

## 🎯 Usage

1. **Open the application** in your browser at `http://localhost:3000`

2. **Generate a Quiz**:
   - Go to the "Generate Quiz" tab
   - Enter a Wikipedia article URL (e.g., `https://en.wikipedia.org/wiki/Artificial_intelligence`)
   - Click "Generate Quiz" and wait for processing (30-60 seconds)
   - View your generated quiz with 5 multiple-choice questions

3. **View Quiz History**:
   - Switch to the "Quiz History" tab
   - See all previously generated quizzes
   - Click "View Details" to see full quiz content

## 🔧 API Endpoints

### Quiz Generation
- `POST /generate_quiz` - Generate quiz from Wikipedia URL
- `GET /quiz/{id}` - Get specific quiz by ID
- `GET /history` - Get all quiz history
- `GET /health` - Health check endpoint

### Example API Usage
```bash
# Generate a quiz
curl -X POST "http://localhost:8000/generate_quiz" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://en.wikipedia.org/wiki/Artificial_intelligence"}'

# Get quiz history
curl "http://localhost:8000/history"
```

## 🎨 UI Components

### Main Components
- **App.jsx** - Main application with tab navigation
- **GenerateQuizTab.jsx** - Quiz generation interface
- **HistoryTab.jsx** - Quiz history management
- **QuizDisplay.jsx** - Reusable quiz display component
- **Modal.jsx** - Modal dialog for quiz details

### Key Features
- **Responsive Design** - Works on all screen sizes
- **Loading States** - Visual feedback during operations
- **Error Handling** - User-friendly error messages
- **Modern UI** - Clean, professional interface with gradients and animations

## 🗄️ Database Schema

### Quiz Table
```sql
CREATE TABLE quizzes (
    id SERIAL PRIMARY KEY,
    url VARCHAR(500) UNIQUE NOT NULL,
    title VARCHAR(300) NOT NULL,
    date_generated TIMESTAMP DEFAULT NOW(),
    scraped_content TEXT NOT NULL,
    full_quiz_data TEXT NOT NULL
);
```

## 🔑 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GROQ_API_KEY` | Groq API key for LLM access | Yes |
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `DEBUG` | Enable debug mode | No |

## 🚀 Deployment

### Backend Deployment
1. Set up PostgreSQL database (recommend Neon or Supabase)
2. Configure environment variables
3. Deploy to platforms like Railway, Heroku, or DigitalOcean

### Frontend Deployment
1. Build the production bundle: `npm run build`
2. Deploy to Vercel, Netlify, or any static hosting service

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

**Happy Quiz Generating! 🧠✨**
