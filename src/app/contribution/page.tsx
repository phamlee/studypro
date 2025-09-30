"use client";
import React, { useState } from "react";
import { ArrowLeft, Plus, Trash2, Save, Eye, Clock, CheckCircle, Brain, Download, Copy, X, HelpCircle } from "lucide-react";
import Link from "next/link";

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  subject: string;
  category: string;
  difficulty: "Easy" | "Medium" | "Hard";
  tags: string[];
  estimatedTime: number; // in seconds
}

interface QuestionContributionProps {
  onBack: () => void;
  user?: {
    name: string;
    email: string;
  };
}

const subjects = [
  "Mathematics",
  "Science",
  "English",
  "History",
  "Geography",
  "Computer Science",
  "Physics",
  "Chemistry",
  "Biology",
  "Economics",
  "Psychology",
  "Philosophy",
];

const categoriesBySubject: Record<string, string[]> = {
  Mathematics: ["Algebra", "Geometry", "Calculus", "Statistics", "Trigonometry", "Number Theory"],
  Science: ["Physics", "Chemistry", "Biology", "Earth Science", "Environmental Science"],
  English: ["Grammar", "Literature", "Writing", "Reading Comprehension", "Vocabulary"],
  History: ["World History", "American History", "Ancient History", "Modern History"],
  Geography: ["Physical Geography", "Human Geography", "World Geography", "Climate"],
  "Computer Science": ["Programming", "Algorithms", "Data Structures", "Software Engineering"],
  Physics: ["Mechanics", "Thermodynamics", "Electromagnetism", "Quantum Physics"],
  Chemistry: ["Organic Chemistry", "Inorganic Chemistry", "Physical Chemistry", "Biochemistry"],
  Biology: ["Cell Biology", "Genetics", "Evolution", "Ecology", "Anatomy"],
  Economics: ["Microeconomics", "Macroeconomics", "International Economics", "Finance"],
  Psychology: ["Cognitive Psychology", "Social Psychology", "Developmental Psychology"],
  Philosophy: ["Ethics", "Logic", "Metaphysics", "Political Philosophy"],
};

const difficultyColors = {
  Easy: "bg-green-100 text-green-800 border-green-200",
  Medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
  Hard: "bg-red-100 text-red-800 border-red-200",
};

export default function QuestionContribution({ onBack, user }: QuestionContributionProps) {
  const [questions, setQuestions] = useState<Question[]>([
    {
      id: "1",
      question: "",
      options: ["", "", "", ""],
      correctAnswer: 0,
      explanation: "",
      subject: "Mathematics",
      category: "Algebra",
      difficulty: "Medium",
      tags: [],
      estimatedTime: 60,
    },
  ]);

  const [activeQuestion, setActiveQuestion] = useState(0);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [newTag, setNewTag] = useState("");

  const addQuestion = () => {
    const newQuestion: Question = {
      id: Date.now().toString(),
      question: "",
      options: ["", "", "", ""],
      correctAnswer: 0,
      explanation: "",
      subject: "Mathematics",
      category: "Algebra",
      difficulty: "Medium",
      tags: [],
      estimatedTime: 60,
    };
    setQuestions([...questions, newQuestion]);
    setActiveQuestion(questions.length);
  };

  const removeQuestion = (index: number) => {
    if (questions.length > 1) {
      const newQuestions = questions.filter((_, i) => i !== index);
      setQuestions(newQuestions);
      if (activeQuestion >= newQuestions.length) {
        setActiveQuestion(newQuestions.length - 1);
      }
    }
  };

  const updateQuestion = (index: number, field: keyof Question, value: any) => {
    const newQuestions = [...questions];
    newQuestions[index] = { ...newQuestions[index], [field]: value };
    setQuestions(newQuestions);

    // Clear error for this field
    const errorKey = `${index}-${field}`;
    if (errors[errorKey]) {
      const newErrors = { ...errors };
      delete newErrors[errorKey];
      setErrors(newErrors);
    }
  };

  const updateOption = (questionIndex: number, optionIndex: number, value: string) => {
    const newQuestions = [...questions];
    newQuestions[questionIndex].options[optionIndex] = value;
    setQuestions(newQuestions);
  };

  const addTag = (questionIndex: number) => {
    if (newTag.trim() && !questions[questionIndex].tags.includes(newTag.trim())) {
      updateQuestion(questionIndex, "tags", [...questions[questionIndex].tags, newTag.trim()]);
      setNewTag("");
    }
  };

  const removeTag = (questionIndex: number, tagIndex: number) => {
    const newTags = questions[questionIndex].tags.filter((_, i) => i !== tagIndex);
    updateQuestion(questionIndex, "tags", newTags);
  };

  const validateQuestions = () => {
    const newErrors: Record<string, string> = {};

    questions.forEach((question, index) => {
      if (!question.question.trim()) {
        newErrors[`${index}-question`] = "Question text is required";
      }

      if (question.options.some((option) => !option.trim())) {
        newErrors[`${index}-options`] = "All answer options must be filled";
      }

      if (!question.explanation.trim()) {
        newErrors[`${index}-explanation`] = "Explanation is required";
      }

      if (question.estimatedTime < 10 || question.estimatedTime > 600) {
        newErrors[`${index}-time`] = "Time must be between 10 and 600 seconds";
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateQuestions()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setSubmitSuccess(true);

      // Reset form after success
      setTimeout(() => {
        setSubmitSuccess(false);
        setQuestions([
          {
            id: "1",
            question: "",
            options: ["", "", "", ""],
            correctAnswer: 0,
            explanation: "",
            subject: "Mathematics",
            category: "Algebra",
            difficulty: "Medium",
            tags: [],
            estimatedTime: 60,
          },
        ]);
        setActiveQuestion(0);
      }, 3000);
    } catch (error) {
      console.error("Submission failed:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const exportQuestions = () => {
    const dataStr = JSON.stringify(questions, null, 2);
    const dataUri = "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);
    const exportFileDefaultName = "studypro-questions.json";

    const linkElement = document.createElement("a");
    linkElement.setAttribute("href", dataUri);
    linkElement.setAttribute("download", exportFileDefaultName);
    linkElement.click();
  };

  const duplicateQuestion = (index: number) => {
    const questionToDuplicate = { ...questions[index], id: Date.now().toString() };
    const newQuestions = [...questions];
    newQuestions.splice(index + 1, 0, questionToDuplicate);
    setQuestions(newQuestions);
    setActiveQuestion(index + 1);
  };

  if (submitSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="max-w-md w-full text-center">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Questions Submitted!</h2>
            <p className="text-gray-600 mb-6">
              Thank you for contributing {questions.length} question{questions.length > 1 ? "s" : ""} to StudyPro. Our team will review and add them
              to the library soon.
            </p>
            <div className="space-y-3">
              <button
                onClick={() => setSubmitSuccess(false)}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                Contribute More Questions
              </button>
              <button
                onClick={onBack}
                className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-200 transition-colors font-semibold"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[activeQuestion];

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
              <Link href={"/"} className="text-2xl font-bold text-gray-900">
                StudyPro
              </Link>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => setIsPreviewMode(!isPreviewMode)}
                className="flex items-center space-x-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <Eye className="w-4 h-4" />
                <span>{isPreviewMode ? "Edit" : "Preview"}</span>
              </button>
              <button
                onClick={exportQuestions}
                className="flex items-center space-x-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Export</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Page Title */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Contribute Questions</h1>
          <p className="text-gray-600">Help build the StudyPro question library by contributing high-quality questions</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Question List Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Questions</h3>
                <button onClick={addQuestion} className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors">
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2 max-h-96 overflow-y-auto">
                {questions.map((question, index) => (
                  <div
                    key={question.id}
                    className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                      activeQuestion === index ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => setActiveQuestion(index)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-900">Question {index + 1}</div>
                        <div className="text-xs text-gray-500 truncate">{question.question || "Untitled question"}</div>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${difficultyColors[question.difficulty]}`}>
                            {question.difficulty}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1 ml-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            duplicateQuestion(index);
                          }}
                          className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                        >
                          <Copy className="w-3 h-3" />
                        </button>
                        {questions.length > 1 && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              removeQuestion(index);
                            }}
                            className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="text-sm text-gray-600 mb-4">
                  Total Questions: <span className="font-semibold">{questions.length}</span>
                </div>
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      <span>Submit All Questions</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {isPreviewMode ? (
              /* Preview Mode */
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Question Preview</h2>
                  <div className="flex items-center space-x-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${difficultyColors[currentQuestion.difficulty]}`}>
                      {currentQuestion.difficulty}
                    </span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">{currentQuestion.subject}</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{currentQuestion.question || "Question text will appear here..."}</h3>
                </div>

                <div className="space-y-3 mb-6">
                  {currentQuestion.options.map((option, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-lg border-2 ${
                        index === currentQuestion.correctAnswer ? "border-green-500 bg-green-50" : "border-gray-200 bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="font-medium text-gray-700">{String.fromCharCode(65 + index)}.</span>
                        <span className="text-gray-900">{option || `Option ${index + 1} text...`}</span>
                        {index === currentQuestion.correctAnswer && <CheckCircle className="w-4 h-4 text-green-500 ml-auto" />}
                      </div>
                    </div>
                  ))}
                </div>

                {currentQuestion.explanation && (
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <h4 className="font-semibold text-blue-900 mb-2">Explanation:</h4>
                    <p className="text-blue-800">{currentQuestion.explanation}</p>
                  </div>
                )}
              </div>
            ) : (
              /* Edit Mode */
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Question {activeQuestion + 1} of {questions.length}
                  </h2>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">
                      Est. {Math.floor(currentQuestion.estimatedTime / 60)}:{(currentQuestion.estimatedTime % 60).toString().padStart(2, "0")}
                    </span>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Question Text */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Question Text *</label>
                    <textarea
                      value={currentQuestion.question}
                      onChange={(e) => updateQuestion(activeQuestion, "question", e.target.value)}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                        errors[`${activeQuestion}-question`] ? "border-red-500" : "border-gray-300"
                      }`}
                      rows={3}
                      placeholder="Enter your question here..."
                    />
                    {errors[`${activeQuestion}-question`] && <p className="mt-1 text-sm text-red-600">{errors[`${activeQuestion}-question`]}</p>}
                  </div>

                  {/* Answer Options */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Answer Options *</label>
                    <div className="space-y-3">
                      {currentQuestion.options.map((option, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <input
                            type="radio"
                            name={`correct-${activeQuestion}`}
                            checked={currentQuestion.correctAnswer === index}
                            onChange={() => updateQuestion(activeQuestion, "correctAnswer", index)}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                          />
                          <span className="font-medium text-gray-700 w-6">{String.fromCharCode(65 + index)}.</span>
                          <input
                            type="text"
                            value={option}
                            onChange={(e) => updateOption(activeQuestion, index, e.target.value)}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            placeholder={`Option ${index + 1}`}
                          />
                        </div>
                      ))}
                    </div>
                    {errors[`${activeQuestion}-options`] && <p className="mt-1 text-sm text-red-600">{errors[`${activeQuestion}-options`]}</p>}
                    <p className="mt-2 text-sm text-gray-500">Select the radio button next to the correct answer</p>
                  </div>

                  {/* Subject and Category */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Subject *</label>
                      <select
                        value={currentQuestion.subject}
                        onChange={(e) => {
                          updateQuestion(activeQuestion, "subject", e.target.value);
                          // Reset category when subject changes
                          const categories = categoriesBySubject[e.target.value] || [];
                          if (categories.length > 0) {
                            updateQuestion(activeQuestion, "category", categories[0]);
                          }
                        }}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      >
                        {subjects.map((subject) => (
                          <option key={subject} value={subject}>
                            {subject}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                      <select
                        value={currentQuestion.category}
                        onChange={(e) => updateQuestion(activeQuestion, "category", e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      >
                        {(categoriesBySubject[currentQuestion.subject] || []).map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Difficulty and Time */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty *</label>
                      <select
                        value={currentQuestion.difficulty}
                        onChange={(e) => updateQuestion(activeQuestion, "difficulty", e.target.value as "Easy" | "Medium" | "Hard")}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      >
                        <option value="Easy">Easy</option>
                        <option value="Medium">Medium</option>
                        <option value="Hard">Hard</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Estimated Time (seconds) *</label>
                      <input
                        type="number"
                        min="10"
                        max="600"
                        value={currentQuestion.estimatedTime}
                        onChange={(e) => updateQuestion(activeQuestion, "estimatedTime", parseInt(e.target.value) || 60)}
                        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                          errors[`${activeQuestion}-time`] ? "border-red-500" : "border-gray-300"
                        }`}
                      />
                      {errors[`${activeQuestion}-time`] && <p className="mt-1 text-sm text-red-600">{errors[`${activeQuestion}-time`]}</p>}
                    </div>
                  </div>

                  {/* Tags */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Tags (Optional)</label>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {currentQuestion.tags.map((tag, index) => (
                        <span key={index} className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                          {tag}
                          <button onClick={() => removeTag(activeQuestion, index)} className="ml-2 text-blue-600 hover:text-blue-800">
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && addTag(activeQuestion)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Add a tag..."
                      />
                      <button
                        onClick={() => addTag(activeQuestion)}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Add
                      </button>
                    </div>
                  </div>

                  {/* Explanation */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Explanation *</label>
                    <textarea
                      value={currentQuestion.explanation}
                      onChange={(e) => updateQuestion(activeQuestion, "explanation", e.target.value)}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                        errors[`${activeQuestion}-explanation`] ? "border-red-500" : "border-gray-300"
                      }`}
                      rows={4}
                      placeholder="Provide a detailed explanation for the correct answer..."
                    />
                    {errors[`${activeQuestion}-explanation`] && (
                      <p className="mt-1 text-sm text-red-600">{errors[`${activeQuestion}-explanation`]}</p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Guidelines */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <div className="flex items-start space-x-3">
            <HelpCircle className="w-6 h-6 text-blue-600 mt-0.5" />
            <div>
              <h3 className="text-lg font-semibold text-blue-900 mb-2">Question Guidelines</h3>
              <ul className="text-blue-800 space-y-1 text-sm">
                <li>• Write clear, concise questions that test specific knowledge</li>
                <li>• Ensure all answer options are plausible but only one is correct</li>
                <li>• Provide detailed explanations that help students learn</li>
                <li>• Use appropriate difficulty levels and realistic time estimates</li>
                <li>• Add relevant tags to help categorize your questions</li>
                <li>• Review your questions in preview mode before submitting</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
