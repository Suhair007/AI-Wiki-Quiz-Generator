import React from 'react';

const QuizDisplay = ({ quizData }) => {
  if (!quizData) return null;

  const { title, summary, key_entities, sections, quiz, related_topics, date_generated } = quizData;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'hard':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="card bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{title}</h2>
            <p className="text-gray-700 leading-relaxed mb-4">{summary}</p>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <span>📅 {formatDate(date_generated)}</span>
              <span>❓ {quiz.length} Questions</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Answer Summary */}
      <div className="card bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
          <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          <span>Quick Answer Guide</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {quiz.map((question, index) => (
            <div key={index} className="flex items-center space-x-2 p-2 bg-white rounded-lg border border-blue-200">
              <span className="text-sm font-medium text-gray-600">Q{index + 1}:</span>
              <span className="text-lg font-bold text-green-700 bg-green-100 px-2 py-1 rounded">
                {question.answer}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Quiz Questions */}
      <div className="space-y-6">
        {quiz.map((question, index) => (
          <div key={index} className="card">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Question {index + 1}
                </h3>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <span className="flex items-center space-x-1">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Correct Answer: <span className="font-semibold text-green-700">{question.answer}</span></span>
                  </span>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(question.difficulty)}`}>
                {question.difficulty}
              </span>
            </div>
            
            <p className="text-gray-800 mb-4 text-lg">{question.question}</p>
            
            <div className="space-y-3 mb-4">
              {question.options.map((option, optionIndex) => {
                const isCorrect = option === question.answer;
                const optionLetter = String.fromCharCode(65 + optionIndex); // A, B, C, D
                
                return (
                  <div
                    key={optionIndex}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 transform ${
                      isCorrect
                        ? 'border-green-500 bg-gradient-to-r from-green-50 to-emerald-50 text-green-800 shadow-lg shadow-green-100 scale-[1.02] ring-2 ring-green-200 ring-opacity-50'
                        : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-300 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                        isCorrect 
                          ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-200' 
                          : 'bg-gray-300 text-gray-700'
                      }`}>
                        {optionLetter}
                      </span>
                      <span className="flex-1 text-base font-medium">{option}</span>
                      {isCorrect && (
                        <div className="flex items-center space-x-2">
                          <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          <span className="text-green-700 font-semibold text-sm">Correct Answer</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
              <h4 className="font-medium text-blue-900 mb-1">Explanation:</h4>
              <p className="text-blue-800 text-sm">{question.explanation}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Key Entities */}
      {(key_entities.people.length > 0 || key_entities.organizations.length > 0 || key_entities.locations.length > 0) && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Entities</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {key_entities.people.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-700 mb-2">👥 People</h4>
                <div className="flex flex-wrap gap-2">
                  {key_entities.people.map((person, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                      {person}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {key_entities.organizations.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-700 mb-2">🏢 Organizations</h4>
                <div className="flex flex-wrap gap-2">
                  {key_entities.organizations.map((org, index) => (
                    <span key={index} className="px-2 py-1 bg-green-100 text-green-800 text-sm rounded-full">
                      {org}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {key_entities.locations.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-700 mb-2">📍 Locations</h4>
                <div className="flex flex-wrap gap-2">
                  {key_entities.locations.map((location, index) => (
                    <span key={index} className="px-2 py-1 bg-purple-100 text-purple-800 text-sm rounded-full">
                      {location}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Sections and Related Topics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sections.length > 0 && (
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">📚 Main Sections</h3>
            <div className="space-y-2">
              {sections.map((section, index) => (
                <div key={index} className="flex items-center space-x-2 text-gray-700">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  <span>{section}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {related_topics.length > 0 && (
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">🔗 Related Topics</h3>
            <div className="flex flex-wrap gap-2">
              {related_topics.map((topic, index) => (
                <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full hover:bg-gray-200 transition-colors">
                  {topic}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizDisplay;
