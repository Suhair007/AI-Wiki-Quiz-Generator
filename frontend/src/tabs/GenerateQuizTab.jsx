import React, { useState } from 'react';
import { apiService } from '../services/api';
import QuizDisplay from '../components/QuizDisplay';

const GenerateQuizTab = () => {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [quizData, setQuizData] = useState(null);

  const validateUrl = (url) => {
    const wikipediaRegex = /^https:\/\/en\.wikipedia\.org\/wiki\/[^\/]+$/;
    return wikipediaRegex.test(url);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setQuizData(null);

    if (!url.trim()) {
      setError('Please enter a Wikipedia URL');
      return;
    }

    if (!validateUrl(url)) {
      setError('Please enter a valid Wikipedia URL (e.g., https://en.wikipedia.org/wiki/Artificial_intelligence)');
      return;
    }

    setIsLoading(true);
    try {
      const result = await apiService.generateQuiz(url);
      setQuizData(result);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setUrl('');
    setQuizData(null);
    setError('');
  };

  return (
    <div className="space-y-6">
      {/* Input Form */}
      <div className="card">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Generate New Quiz</h2>
          <p className="text-gray-600">
            Enter a Wikipedia article URL to generate an educational quiz with 5 multiple-choice questions.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="url" className="block text-sm font-medium text-gray-700 mb-2">
              Wikipedia Article URL
            </label>
            <input
              type="url"
              id="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://en.wikipedia.org/wiki/Artificial_intelligence"
              className="input-field"
              disabled={isLoading}
            />
            <p className="mt-1 text-sm text-gray-500">
              Example: https://en.wikipedia.org/wiki/Artificial_intelligence
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-800">{error}</p>
                </div>
              </div>
            </div>
          )}

          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={isLoading || !url.trim()}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Generating Quiz...</span>
                </>
              ) : (
                <>
                  <span>🧠</span>
                  <span>Generate Quiz</span>
                </>
              )}
            </button>

            {quizData && (
              <button
                type="button"
                onClick={handleReset}
                className="btn-secondary flex items-center space-x-2"
              >
                <span>🔄</span>
                <span>Generate Another</span>
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="card text-center">
          <div className="flex flex-col items-center space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            <div>
              <h3 className="text-lg font-medium text-gray-900">Generating Your Quiz</h3>
              <p className="text-gray-600">This may take 30-60 seconds while we process the article and generate questions...</p>
            </div>
          </div>
        </div>
      )}

      {/* Quiz Display */}
      {quizData && !isLoading && (
        <QuizDisplay quizData={quizData} />
      )}
    </div>
  );
};

export default GenerateQuizTab;
