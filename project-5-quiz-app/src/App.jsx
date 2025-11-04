import React, { useState } from 'react'
import './App.css'

const questions = [
  {
    question: "What is React?",
    options: ["A library", "A framework", "A programming language", "A database"],
    correct: 0
  },
  {
    question: "Which hook is used for state management?",
    options: ["useEffect", "useState", "useContext", "useReducer"],
    correct: 1
  },
  {
    question: "What is JSX?",
    options: ["JavaScript XML", "Java XML", "JSON XML", "JavaScript Extension"],
    correct: 0
  },
  {
    question: "React uses which algorithm for DOM updates?",
    options: ["Real DOM", "Virtual DOM", "Shadow DOM", "No DOM"],
    correct: 1
  },
  {
    question: "Props in React are?",
    options: ["Mutable", "Immutable", "Both", "None"],
    correct: 1
  }
]

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [showAnswer, setShowAnswer] = useState(false)

  const handleAnswerClick = (index) => {
    setSelectedAnswer(index)
    setShowAnswer(true)
    
    if (index === questions[currentQuestion].correct) {
      setScore(score + 1)
    }

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setSelectedAnswer(null)
        setShowAnswer(false)
      } else {
        setShowResult(true)
      }
    }, 1500)
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setScore(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setShowAnswer(false)
  }

  if (showResult) {
    return (
      <div className="app">
        <div className="result-card">
          <h1>🎉 Quiz Complete!</h1>
          <p className="author">By Nitish</p>
          <div className="score">
            <h2>Your Score</h2>
            <div className="score-number">
              {score} / {questions.length}
            </div>
            <div className="percentage">
              {Math.round((score / questions.length) * 100)}%
            </div>
          </div>
          <button className="reset-btn" onClick={resetQuiz}>
            Take Quiz Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <header>
        <h1>🧠 Quiz App</h1>
        <p className="author">By Nitish</p>
      </header>

      <div className="progress-bar">
        <div 
          className="progress-fill"
          style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
        ></div>
      </div>

      <div className="question-card">
        <div className="question-header">
          <span className="question-number">
            Question {currentQuestion + 1} of {questions.length}
          </span>
          <span className="score-display">Score: {score}</span>
        </div>

        <h2 className="question">{questions[currentQuestion].question}</h2>

        <div className="options">
          {questions[currentQuestion].options.map((option, index) => {
            let className = 'option'
            if (showAnswer) {
              if (index === questions[currentQuestion].correct) {
                className += ' correct'
              } else if (index === selectedAnswer && index !== questions[currentQuestion].correct) {
                className += ' wrong'
              }
            }
            
            return (
              <button
                key={index}
                className={className}
                onClick={() => handleAnswerClick(index)}
                disabled={showAnswer}
              >
                {option}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default App

