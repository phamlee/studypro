"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import { CheckCircle, XCircle, BarChart3, ArrowLeft, ArrowRight, Flag, Target, Award, RefreshCw, BookOpen } from "lucide-react";
import TimeCount, { TimerHandle } from "../time/timeCount";
import CompletedPractice from "./completed-paractice";

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: "Easy" | "Medium" | "Hard";
  subject: string;
}

export interface Answer {
  questionId: number;
  selectedAnswer: number | null;
  isCorrect: boolean;
  timeSpent: number;
}

const sampleQuestions: Question[] = [
  {
    id: 1,
    question: "What is the derivative of x² + 3x + 2?",
    options: ["2x + 3", "x² + 3", "2x + 2", "x + 3"],
    correctAnswer: 0,
    explanation: "The derivative of x² is 2x, the derivative of 3x is 3, and the derivative of a constant is 0. Therefore, the answer is 2x + 3.",
    difficulty: "Medium",
    subject: "Mathematics",
  },
  {
    id: 2,
    question: "Which of the following is NOT a renewable energy source?",
    options: ["Solar power", "Wind power", "Coal", "Hydroelectric power"],
    correctAnswer: 2,
    explanation:
      "Coal is a fossil fuel and is considered non-renewable because it takes millions of years to form and cannot be replenished on a human timescale.",
    difficulty: "Easy",
    subject: "Science",
  },
  {
    id: 3,
    question: "What is the past tense of the verb 'to go'?",
    options: ["Goed", "Gone", "Went", "Going"],
    correctAnswer: 2,
    explanation: "'Went' is the simple past tense of 'go'. 'Gone' is the past participle, and 'goed' is not a correct form.",
    difficulty: "Easy",
    subject: "English",
  },
  {
    id: 4,
    question: "In which year did World War II end?",
    options: ["1944", "1945", "1946", "1947"],
    correctAnswer: 1,
    explanation:
      "World War II ended in 1945 with the surrender of Japan in September, following the atomic bombings and the Soviet invasion of Manchuria.",
    difficulty: "Medium",
    subject: "History",
  },
  {
    id: 5,
    question: "What is the chemical symbol for gold?",
    options: ["Go", "Gd", "Au", "Ag"],
    correctAnswer: 2,
    explanation: "The chemical symbol for gold is Au, which comes from the Latin word 'aurum' meaning gold.",
    difficulty: "Medium",
    subject: "Science",
  },
  {
    id: 6,
    question: "Which planet is known as the 'Red Planet'?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: 1,
    explanation: "Mars is known as the 'Red Planet' due to iron oxide (rust) on its surface, which gives it a reddish appearance.",
    difficulty: "Easy",
    subject: "Science",
  },
  {
    id: 7,
    question: "What is 15% of 200?",
    options: ["25", "30", "35", "40"],
    correctAnswer: 1,
    explanation: "15% of 200 = 0.15 × 200 = 30",
    difficulty: "Easy",
    subject: "Mathematics",
  },
  {
    id: 8,
    question: "Who wrote the novel '1984'?",
    options: ["Aldous Huxley", "George Orwell", "Ray Bradbury", "H.G. Wells"],
    correctAnswer: 1,
    explanation: "George Orwell wrote '1984', a dystopian novel published in 1949 about totalitarian surveillance and control.",
    difficulty: "Medium",
    subject: "English",
  },
  {
    id: 9,
    question: "What is the capital of Australia?",
    options: ["Sydney", "Melbourne", "Canberra", "Perth"],
    correctAnswer: 2,
    explanation: "Canberra is the capital city of Australia, located in the Australian Capital Territory between Sydney and Melbourne.",
    difficulty: "Medium",
    subject: "Geography",
  },
  {
    id: 10,
    question: "Which of these is a prime number?",
    options: ["15", "21", "17", "25"],
    correctAnswer: 2,
    explanation: "17 is a prime number because it can only be divided by 1 and itself. The other numbers have additional factors.",
    difficulty: "Hard",
    subject: "Mathematics",
  },
];

interface PracticeTestProps {
  onBack: () => void;
}

export default function PracticeTest({ onBack }: PracticeTestProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [isCompleted, setIsCompleted] = useState(false);
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<number>>(new Set());
  const timerRef = useRef<TimerHandle>(null);

  // Timer effect

  // Reset question start time when question changes
  useEffect(() => {
    setQuestionStartTime(Date.now());
    setSelectedAnswer(null);

    // Load previous answer if exists
    const existingAnswer = answers.find((a) => a.questionId === sampleQuestions[currentQuestion].id);
    if (existingAnswer) {
      setSelectedAnswer(existingAnswer.selectedAnswer);
    }
  }, [currentQuestion, answers]);
  const handleTimeUp = useCallback(() => {
    console.log("⏰ Hết giờ, auto submit");
    handleSubmitTest();
  }, []);

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer !== null) {
      const timeSpent = Math.floor((Date.now() - questionStartTime) / 1000);
      const question = sampleQuestions[currentQuestion];
      const isCorrect = selectedAnswer === question.correctAnswer;

      // Update or add answer
      const newAnswers = answers.filter((a) => a.questionId !== question.id);
      newAnswers.push({
        questionId: question.id,
        selectedAnswer,
        isCorrect,
        timeSpent,
      });
      setAnswers(newAnswers);
    }

    if (currentQuestion < sampleQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const toggleFlag = () => {
    const newFlagged = new Set(flaggedQuestions);
    if (newFlagged.has(currentQuestion)) {
      newFlagged.delete(currentQuestion);
    } else {
      newFlagged.add(currentQuestion);
    }
    setFlaggedQuestions(newFlagged);
  };

  const handleSubmitTest = () => {
    if (selectedAnswer !== null) {
      const timeSpent = Math.floor((Date.now() - questionStartTime) / 1000);
      const question = sampleQuestions[currentQuestion];
      const isCorrect = selectedAnswer === question.correctAnswer;

      const newAnswers = answers.filter((a) => a.questionId !== question.id);
      newAnswers.push({
        questionId: question.id,
        selectedAnswer,
        isCorrect,
        timeSpent,
      });
      setAnswers(newAnswers);
    }
    setIsCompleted(true);
  };

  const restartTest = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setSelectedAnswer(null);
    setIsCompleted(false);
    setFlaggedQuestions(new Set());
  };

  const correctAnswers = answers.filter((a) => a.isCorrect).length;
  const incorrectAnswers = answers.filter((a) => !a.isCorrect).length;

  if (isCompleted) {
    return (
      <CompletedPractice
        correctAnswers={correctAnswers}
        inCorrectAnswers={incorrectAnswers}
        answers={answers}
        restartTest={restartTest}
        timeElapsed={timerRef.current?.getTimeElapsed() || 0}
        sampleQuestions={sampleQuestions}
      />
    );
  }

  const question = sampleQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / sampleQuestions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button onClick={onBack} className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back to Home</span>
            </button>

            <div className="flex items-center space-x-6">
              <TimeCount ref={timerRef} duration={600} onTimeUp={handleTimeUp} />
              <div className="flex items-center space-x-2 text-gray-600">
                <BookOpen className="w-5 h-5" />
                <span className="font-medium">
                  {currentQuestion + 1} of {sampleQuestions.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-600">Progress</span>
            <span className="text-sm font-medium text-gray-600">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-4">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Question {currentQuestion + 1}</span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    question.difficulty === "Easy"
                      ? "bg-green-100 text-green-800"
                      : question.difficulty === "Medium"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {question.difficulty}
                </span>
                <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">{question.subject}</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 leading-relaxed">{question.question}</h2>
            </div>
            <button
              onClick={toggleFlag}
              className={`p-2 rounded-lg transition-colors ${
                flaggedQuestions.has(currentQuestion) ? "bg-yellow-100 text-yellow-600" : "bg-gray-100 text-gray-400 hover:text-gray-600"
              }`}
            >
              <Flag className="w-5 h-5" />
            </button>
          </div>

          {/* Answer Options */}
          <div className="space-y-3 mb-8">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                className={`w-full p-4 text-left rounded-xl border-2 transition-all hover:shadow-md ${
                  selectedAnswer === index ? "border-blue-500 bg-blue-50 shadow-md" : "border-gray-200 bg-gray-50 hover:border-gray-300"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      selectedAnswer === index ? "border-blue-500 bg-blue-500" : "border-gray-300"
                    }`}
                  >
                    {selectedAnswer === index && <div className="w-2 h-2 bg-white rounded-full"></div>}
                  </div>
                  <span className="font-medium text-gray-700">{String.fromCharCode(65 + index)}.</span>
                  <span className="text-gray-900 flex-1">{option}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center">
            <button
              onClick={handlePreviousQuestion}
              disabled={currentQuestion === 0}
              className="flex items-center space-x-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Previous</span>
            </button>

            <div className="flex items-center space-x-4">
              {currentQuestion === sampleQuestions.length - 1 ? (
                <button
                  onClick={handleSubmitTest}
                  className="bg-green-600 text-white px-8 py-3 rounded-xl hover:bg-green-700 transition-colors font-semibold flex items-center space-x-2"
                >
                  <Target className="w-5 h-5" />
                  <span>Submit Test</span>
                </button>
              ) : (
                <button
                  onClick={handleNextQuestion}
                  disabled={selectedAnswer === null}
                  className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors font-semibold flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>Next</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Stats Panel */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center space-x-2 mb-2">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-medium text-gray-600">Answered</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{answers.length}</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center space-x-2 mb-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="text-sm font-medium text-gray-600">Correct</span>
            </div>
            <div className="text-2xl font-bold text-green-600">{correctAnswers}</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center space-x-2 mb-2">
              <XCircle className="w-5 h-5 text-red-600" />
              <span className="text-sm font-medium text-gray-600">Incorrect</span>
            </div>
            <div className="text-2xl font-bold text-red-600">{incorrectAnswers}</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center space-x-2 mb-2">
              <Flag className="w-5 h-5 text-yellow-600" />
              <span className="text-sm font-medium text-gray-600">Flagged</span>
            </div>
            <div className="text-2xl font-bold text-yellow-600">{flaggedQuestions.size}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
