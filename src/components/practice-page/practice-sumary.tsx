"use client";
import React, { useState } from "react";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Target,
  TrendingUp,
  TrendingDown,
  BookOpen,
  CheckCircle,
  XCircle,
  BarChart3,
  Search,
  Download,
  Award,
  AlertCircle,
  Brain,
  Zap,
} from "lucide-react";
import { NamePage } from "@/constant";

interface PracticeSession {
  id: string;
  title: string;
  subject: string;
  date: string;
  duration: number; // in minutes
  totalQuestions: number;
  correctAnswers: number;
  score: number;
  difficulty: "Easy" | "Medium" | "Hard";
  topics: string[];
}

interface IncorrectQuestion {
  id: string;
  sessionId: string;
  sessionTitle: string;
  question: string;
  yourAnswer: string;
  correctAnswer: string;
  explanation: string;
  subject: string;
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
  date: string;
}

interface WeakArea {
  subject: string;
  topic: string;
  incorrectCount: number;
  totalAttempts: number;
  accuracy: number;
  trend: "improving" | "declining" | "stable";
}

const mockPracticeSessions: PracticeSession[] = [
  {
    id: "1",
    title: "Mathematics - Algebra Fundamentals",
    subject: "Mathematics",
    date: "2024-01-15",
    duration: 25,
    totalQuestions: 20,
    correctAnswers: 17,
    score: 85,
    difficulty: "Medium",
    topics: ["Linear Equations", "Quadratic Functions", "Polynomials"],
  },
  {
    id: "2",
    title: "Biology - Cell Structure",
    subject: "Biology",
    date: "2024-01-14",
    duration: 30,
    totalQuestions: 25,
    correctAnswers: 22,
    score: 88,
    difficulty: "Hard",
    topics: ["Cell Membrane", "Organelles", "Cell Division"],
  },
  {
    id: "3",
    title: "English - Grammar Basics",
    subject: "English",
    date: "2024-01-13",
    duration: 20,
    totalQuestions: 15,
    correctAnswers: 14,
    score: 93,
    difficulty: "Easy",
    topics: ["Verb Tenses", "Subject-Verb Agreement", "Punctuation"],
  },
  {
    id: "4",
    title: "History - World War II",
    subject: "History",
    date: "2024-01-12",
    duration: 35,
    totalQuestions: 30,
    correctAnswers: 24,
    score: 80,
    difficulty: "Medium",
    topics: ["Major Battles", "Key Figures", "Timeline"],
  },
  {
    id: "5",
    title: "Chemistry - Periodic Table",
    subject: "Chemistry",
    date: "2024-01-11",
    duration: 28,
    totalQuestions: 22,
    correctAnswers: 19,
    score: 86,
    difficulty: "Medium",
    topics: ["Element Properties", "Chemical Bonds", "Reactions"],
  },
];

const mockIncorrectQuestions: IncorrectQuestion[] = [
  {
    id: "1",
    sessionId: "1",
    sessionTitle: "Mathematics - Algebra Fundamentals",
    question: "What is the derivative of x² + 3x + 2?",
    yourAnswer: "x² + 3",
    correctAnswer: "2x + 3",
    explanation: "The derivative of x² is 2x, the derivative of 3x is 3, and the derivative of a constant is 0.",
    subject: "Mathematics",
    topic: "Derivatives",
    difficulty: "Medium",
    date: "2024-01-15",
  },
  {
    id: "2",
    sessionId: "2",
    sessionTitle: "Biology - Cell Structure",
    question: "Which organelle is responsible for protein synthesis?",
    yourAnswer: "Mitochondria",
    correctAnswer: "Ribosomes",
    explanation: "Ribosomes are the cellular structures responsible for protein synthesis, while mitochondria produce energy.",
    subject: "Biology",
    topic: "Organelles",
    difficulty: "Easy",
    date: "2024-01-14",
  },
  {
    id: "3",
    sessionId: "4",
    sessionTitle: "History - World War II",
    question: "When did the Battle of Stalingrad begin?",
    yourAnswer: "August 1942",
    correctAnswer: "August 23, 1942",
    explanation: "The Battle of Stalingrad began on August 23, 1942, and was one of the turning points of WWII.",
    subject: "History",
    topic: "Major Battles",
    difficulty: "Hard",
    date: "2024-01-12",
  },
];

const mockWeakAreas: WeakArea[] = [
  {
    subject: "Mathematics",
    topic: "Derivatives",
    incorrectCount: 5,
    totalAttempts: 12,
    accuracy: 58,
    trend: "improving",
  },
  {
    subject: "Biology",
    topic: "Organelles",
    incorrectCount: 3,
    totalAttempts: 8,
    accuracy: 62,
    trend: "stable",
  },
  {
    subject: "History",
    topic: "Timeline",
    incorrectCount: 4,
    totalAttempts: 9,
    accuracy: 56,
    trend: "declining",
  },
];

interface PracticeSummaryProps {
  onBack: () => void;
}

export default function PracticeSummary({ onBack }: PracticeSummaryProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("date");

  const totalSessions = mockPracticeSessions.length;
  const totalQuestions = mockPracticeSessions.reduce((sum, session) => sum + session.totalQuestions, 0);
  const totalCorrect = mockPracticeSessions.reduce((sum, session) => sum + session.correctAnswers, 0);
  const totalIncorrect = totalQuestions - totalCorrect;
  const averageScore = Math.round(mockPracticeSessions.reduce((sum, session) => sum + session.score, 0) / totalSessions);
  const totalStudyTime = mockPracticeSessions.reduce((sum, session) => sum + session.duration, 0);

  const subjects = ["All", ...Array.from(new Set(mockPracticeSessions.map((session) => session.subject)))];

  const filteredSessions = mockPracticeSessions.filter((session) => {
    const matchesSubject = selectedSubject === "All" || session.subject === selectedSubject;
    const matchesSearch =
      session.title.toLowerCase().includes(searchTerm.toLowerCase()) || session.subject.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSubject && matchesSearch;
  });

  const filteredIncorrectQuestions = mockIncorrectQuestions.filter((question) => {
    const matchesSubject = selectedSubject === "All" || question.subject === selectedSubject;
    const matchesSearch =
      question.question.toLowerCase().includes(searchTerm.toLowerCase()) || question.topic.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSubject && matchesSearch;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-100 text-green-800";
      case "Medium":
        return "bg-yellow-100 text-yellow-800";
      case "Hard":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600";
    if (score >= 70) return "text-yellow-600";
    return "text-red-600";
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "improving":
        return <TrendingUp className="w-4 h-4 text-green-500" />;
      case "declining":
        return <TrendingDown className="w-4 h-4 text-red-500" />;
      default:
        return <div className="w-4 h-4 bg-gray-400 rounded-full" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: <BarChart3 className="w-5 h-5" /> },
    { id: "sessions", label: "Practice History", icon: <BookOpen className="w-5 h-5" /> },
    { id: "incorrect", label: "Incorrect Questions", icon: <XCircle className="w-5 h-5" /> },
    { id: "weak-areas", label: "Weak Areas", icon: <AlertCircle className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button onClick={onBack} className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back to Home</span>
            </button>

            <div className="flex items-center space-x-2">
              <Brain className="w-8 h-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">{NamePage}</span>
            </div>

            <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              <Download className="w-4 h-4" />
              <span>Export Report</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Practice Summary</h1>
          <p className="text-gray-600">Comprehensive analysis of your study progress and performance</p>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-2xl shadow-lg mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id ? "border-blue-500 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-8">
            {activeTab === "overview" && (
              <div className="space-y-8">
                {/* Key Statistics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-xl">
                    <div className="flex items-center space-x-3 mb-2">
                      <BookOpen className="w-6 h-6 text-blue-600" />
                      <span className="text-sm font-medium text-blue-800">Total Sessions</span>
                    </div>
                    <div className="text-3xl font-bold text-blue-900">{totalSessions}</div>
                  </div>

                  <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-xl">
                    <div className="flex items-center space-x-3 mb-2">
                      <Target className="w-6 h-6 text-green-600" />
                      <span className="text-sm font-medium text-green-800">Average Score</span>
                    </div>
                    <div className="text-3xl font-bold text-green-900">{averageScore}%</div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-6 rounded-xl">
                    <div className="flex items-center space-x-3 mb-2">
                      <Clock className="w-6 h-6 text-purple-600" />
                      <span className="text-sm font-medium text-purple-800">Study Time</span>
                    </div>
                    <div className="text-3xl font-bold text-purple-900">
                      {Math.floor(totalStudyTime / 60)}h {totalStudyTime % 60}m
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-6 rounded-xl">
                    <div className="flex items-center space-x-3 mb-2">
                      <Zap className="w-6 h-6 text-orange-600" />
                      <span className="text-sm font-medium text-orange-800">Questions</span>
                    </div>
                    <div className="text-3xl font-bold text-orange-900">{totalQuestions}</div>
                  </div>
                </div>

                {/* Performance Breakdown */}
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-gray-50 p-6 rounded-xl">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Answer Breakdown</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-500" />
                          <span className="text-gray-700">Correct Answers</span>
                        </div>
                        <span className="font-semibold text-green-600">{totalCorrect}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <XCircle className="w-5 h-5 text-red-500" />
                          <span className="text-gray-700">Incorrect Answers</span>
                        </div>
                        <span className="font-semibold text-red-600">{totalIncorrect}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div className="bg-green-500 h-3 rounded-full" style={{ width: `${(totalCorrect / totalQuestions) * 100}%` }}></div>
                      </div>
                      <div className="text-center text-sm text-gray-600">{Math.round((totalCorrect / totalQuestions) * 100)}% Accuracy Rate</div>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-6 rounded-xl">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Subject Performance</h3>
                    <div className="space-y-3">
                      {subjects.slice(1).map((subject) => {
                        const subjectSessions = mockPracticeSessions.filter((s) => s.subject === subject);
                        const subjectAvg = Math.round(subjectSessions.reduce((sum, s) => sum + s.score, 0) / subjectSessions.length);
                        return (
                          <div key={subject} className="flex items-center justify-between">
                            <span className="text-gray-700">{subject}</span>
                            <div className="flex items-center space-x-2">
                              <div className="w-20 bg-gray-200 rounded-full h-2">
                                <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${subjectAvg}%` }}></div>
                              </div>
                              <span className="font-semibold text-gray-900 w-10">{subjectAvg}%</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Recent Performance Trend */}
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Performance</h3>
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    {mockPracticeSessions.slice(0, 5).map((session) => (
                      <div key={session.id} className="text-center">
                        <div className={`text-2xl font-bold mb-1 ${getScoreColor(session.score)}`}>{session.score}%</div>
                        <div className="text-xs text-gray-500">{formatDate(session.date)}</div>
                        <div className="text-xs text-gray-600 mt-1">{session.subject}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "sessions" && (
              <div className="space-y-6">
                {/* Filters */}
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        placeholder="Search sessions..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                  <select
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    {subjects.map((subject) => (
                      <option key={subject} value={subject}>
                        {subject}
                      </option>
                    ))}
                  </select>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="date">Sort by Date</option>
                    <option value="score">Sort by Score</option>
                    <option value="duration">Sort by Duration</option>
                  </select>
                </div>

                {/* Sessions List */}
                <div className="space-y-4">
                  {filteredSessions.map((session) => (
                    <div key={session.id} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">{session.title}</h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <div className="flex items-center space-x-1">
                              <Calendar className="w-4 h-4" />
                              <span>{formatDate(session.date)}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Clock className="w-4 h-4" />
                              <span>{session.duration} min</span>
                            </div>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(session.difficulty)}`}>
                              {session.difficulty}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={`text-2xl font-bold ${getScoreColor(session.score)}`}>{session.score}%</div>
                          <div className="text-sm text-gray-600">
                            {session.correctAnswers}/{session.totalQuestions}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-2">
                          {session.topics.map((topic, index) => (
                            <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                              {topic}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-sm text-green-600">{session.correctAnswers} correct</span>
                          <XCircle className="w-4 h-4 text-red-500" />
                          <span className="text-sm text-red-600">{session.totalQuestions - session.correctAnswers} incorrect</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "incorrect" && (
              <div className="space-y-6">
                {/* Filters */}
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        placeholder="Search incorrect questions..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                  <select
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    {subjects.map((subject) => (
                      <option key={subject} value={subject}>
                        {subject}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Incorrect Questions List */}
                <div className="space-y-6">
                  {filteredIncorrectQuestions.map((question) => (
                    <div key={question.id} className="bg-white border border-red-200 rounded-xl p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <span className="text-sm font-medium text-gray-600">{question.sessionTitle}</span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(question.difficulty)}`}>
                              {question.difficulty}
                            </span>
                            <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded-full">{question.topic}</span>
                          </div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-3">{question.question}</h3>
                        </div>
                        <div className="text-sm text-gray-500">{formatDate(question.date)}</div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                          <div className="flex items-center space-x-2 mb-2">
                            <XCircle className="w-4 h-4 text-red-500" />
                            <span className="text-sm font-medium text-red-800">Your Answer</span>
                          </div>
                          <p className="text-red-900">{question.yourAnswer}</p>
                        </div>

                        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                          <div className="flex items-center space-x-2 mb-2">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span className="text-sm font-medium text-green-800">Correct Answer</span>
                          </div>
                          <p className="text-green-900">{question.correctAnswer}</p>
                        </div>
                      </div>

                      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                        <div className="flex items-center space-x-2 mb-2">
                          <Brain className="w-4 h-4 text-blue-600" />
                          <span className="text-sm font-medium text-blue-800">Explanation</span>
                        </div>
                        <p className="text-blue-900">{question.explanation}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "weak-areas" && (
              <div className="space-y-6">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="w-5 h-5 text-yellow-600" />
                    <span className="text-sm font-medium text-yellow-800">Focus on these areas to improve your overall performance</span>
                  </div>
                </div>

                <div className="grid gap-6">
                  {mockWeakAreas.map((area, index) => (
                    <div key={index} className="bg-white border border-gray-200 rounded-xl p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {area.subject} - {area.topic}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1">
                            {area.incorrectCount} incorrect out of {area.totalAttempts} attempts
                          </p>
                        </div>
                        <div className="flex items-center space-x-2">
                          {getTrendIcon(area.trend)}
                          <span className="text-sm text-gray-600 capitalize">{area.trend}</span>
                        </div>
                      </div>

                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-700">Accuracy Rate</span>
                          <span
                            className={`text-sm font-semibold ${
                              area.accuracy >= 70 ? "text-green-600" : area.accuracy >= 50 ? "text-yellow-600" : "text-red-600"
                            }`}
                          >
                            {area.accuracy}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              area.accuracy >= 70 ? "bg-green-500" : area.accuracy >= 50 ? "bg-yellow-500" : "bg-red-500"
                            }`}
                            style={{ width: `${area.accuracy}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-600">Needs {area.accuracy < 70 ? "immediate" : "some"} attention</div>
                        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors">
                          Practice More
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Study Recommendations */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-blue-900 mb-4">Study Recommendations</h3>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <Award className="w-5 h-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="text-blue-900 font-medium">Focus on Mathematics - Derivatives</p>
                        <p className="text-blue-700 text-sm">Your weakest area with 58% accuracy. Practice 15-20 questions daily.</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Award className="w-5 h-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="text-blue-900 font-medium">Review Biology - Organelles</p>
                        <p className="text-blue-700 text-sm">Stable performance but room for improvement. Review key concepts weekly.</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Award className="w-5 h-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="text-blue-900 font-medium">Urgent: History - Timeline</p>
                        <p className="text-blue-700 text-sm">Declining performance needs immediate attention. Create timeline study aids.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
