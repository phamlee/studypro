/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Flag, Target, X, RefreshCw } from "lucide-react";
import { Answer, IQuestion } from "../practice-page";
import { capitalize, shuffleArray } from "@/utils/utils";
import QuizExamSelect from "../select/quizExam.select";
import { Difficulty } from "@/constant";
import CancelQuizModal from "../modal/quizCancel.modal";

interface ExamProps {
  questions: IQuestion[];
  currentQuestion: number;
  setCurrentQuestion: React.Dispatch<React.SetStateAction<number>>;
  answers: Answer[];
  setAnswers: React.Dispatch<React.SetStateAction<Answer[]>>;
  isCompleted: boolean;
  setIsCompleted: React.Dispatch<React.SetStateAction<boolean>>;
  flaggedQuestions: Set<number>;
  setFlaggedQuestions: React.Dispatch<React.SetStateAction<Set<number>>>;
  skippedQuestions: Set<number>;
  setSkippedQuestions: React.Dispatch<React.SetStateAction<Set<number>>>;
  handleSubmitTest: (answers: Answer[]) => void;
  isLoading: boolean;
}
export default function ExamGroup({
  questions,
  answers,
  currentQuestion,
  setAnswers,
  setCurrentQuestion,
  isCompleted,
  setSkippedQuestions,
  skippedQuestions,
  setIsCompleted,
  setFlaggedQuestions,
  flaggedQuestions,
  handleSubmitTest,
  isLoading,
}: ExamProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string[] | null>(null);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [showCancelModal, setShowCancelModal] = useState(false);
  // Reset question start time when question changes

  const question = questions[currentQuestion];
  useEffect(() => {
    setQuestionStartTime(Date.now());
    setSelectedAnswer(null);

    const existingAnswer = answers.find((a) => a.questionId === questions[currentQuestion]._id);
    if (existingAnswer) {
      setSelectedAnswer(existingAnswer.selectedAnswer);
    }
    if (!existingAnswer) question.options = shuffleArray(question.options);
  }, [currentQuestion]);

  const handleClearAnswer = () => {
    setSelectedAnswer(null);
    // Remove answer from answers array if it exists
    if (!answers.find((a) => a.questionId === questions[currentQuestion]._id)) return;
    const newAnswers = answers.filter((a) => a.questionId !== questions[currentQuestion]._id);
    setAnswers(newAnswers);
  };
  const handleSkipQuestion = () => {
    const newSkipped = new Set(skippedQuestions);
    newSkipped.add(currentQuestion);
    setSkippedQuestions(newSkipped);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setIsCompleted(true);
    }
  };
  const handleAnswerSelect = (answerKey: string) => {
    if (question.multiChoice) {
      if (selectedAnswer?.includes(answerKey)) {
        setSelectedAnswer(selectedAnswer.filter((ans) => ans !== answerKey));
      } else {
        setSelectedAnswer([...(selectedAnswer || []), answerKey]);
      }
      return;
    }
    setSelectedAnswer([answerKey]);
  };
  const handleCancelTest = () => {
    setShowCancelModal(true);
  };
  const handleNextQuestion = () => {
    if (selectedAnswer?.length) {
      const timeSpent = Math.floor((Date.now() - questionStartTime) / 1000); // in seconds
      const question = questions[currentQuestion];
      // Update or add answer
      const newAnswers = answers.filter((a) => a.questionId !== question._id);
      newAnswers.push({
        questionId: question._id,
        selectedAnswer,
        timeSpent,
      });
      setAnswers(newAnswers);
    }
    if (currentQuestion < questions.length - 1) {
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
  const handleSubmit = () => {
    if (selectedAnswer !== null) {
      const timeSpent = Math.floor((Date.now() - questionStartTime) / 1000); // in seconds
      const question = questions[currentQuestion];
      const newAnswers = answers.filter((a) => a.questionId !== question._id);
      newAnswers.push({
        questionId: question._id,
        selectedAnswer,
        timeSpent,
      });
      setAnswers(newAnswers);
      return handleSubmitTest(newAnswers);
    }
    handleSubmitTest(answers);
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
  const confirmCancelTest = () => {
    // Clear state and navigate back
    // onBack();
  };
  const options = question.options;
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
      <div className="flex items-start justify-between mb-6">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-4">
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Question {currentQuestion + 1}</span>
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                question.level === Difficulty.hard
                  ? "bg-red-100 text-red-800"
                  : question.level === Difficulty.medium
                  ? "bg-yellow-100 text-yellow-800"
                  : "bg-green-100 text-green-800"
              }`}
            >
              {capitalize(question.level || Difficulty.easy)}
            </span>
            <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">{question.category}</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 leading-relaxed">{question.question}</h2>
        </div>
        <button
          disabled={isCompleted}
          onClick={toggleFlag}
          className={`p-2 rounded-lg transition-colors ${
            flaggedQuestions.has(currentQuestion)
              ? "bg-yellow-100 text-yellow-600"
              : "bg-gray-100 text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
          }`}
        >
          <Flag className="w-5 h-5" />
        </button>
      </div>

      {/* Answer Options */}
      <div className="space-y-3 mb-8">
        {options.map((option, index) => (
          <QuizExamSelect
            key={option.key}
            option={option}
            index={index}
            selectedAnswer={selectedAnswer}
            handleAnswerSelect={handleAnswerSelect}
            multiSelect={question.multiChoice}
            isCompleted={isCompleted}
          />
        ))}
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <button
            disabled={isCompleted}
            onClick={handleCancelTest}
            className="flex items-center space-x-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <X className="w-4 h-4" />
            <span>Cancel</span>
          </button>
          <button
            onClick={handlePreviousQuestion}
            disabled={isCompleted || currentQuestion === 0}
            className="flex items-center space-x-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Previous</span>
          </button>
        </div>

        <div className="flex items-center space-x-4">
          {selectedAnswer !== null && (
            <button
              disabled={isCompleted}
              onClick={handleClearAnswer}
              className="flex items-center space-x-2 px-4 py-2 bg-orange-100 text-orange-700 rounded-lg hover:bg-orange-200 transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Clear</span>
            </button>
          )}
          <button
            disabled={isCompleted || currentQuestion >= questions.length - 1}
            onClick={handleSkipQuestion}
            className="flex items-center space-x-2 px-4 py-2 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowRight className="w-4 h-4" />
            <span>Skip</span>
          </button>
          {currentQuestion === questions.length - 1 ? (
            <button
              disabled={isLoading || isCompleted || answers.length !== questions.length - (selectedAnswer ? 1 : 0)}
              onClick={handleSubmit}
              className="bg-green-600 text-white px-8 py-3 rounded-xl hover:bg-green-700 transition-colors font-semibold flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Target className="w-5 h-5" />
              <span>Submit Test</span>
            </button>
          ) : (
            <button
              onClick={handleNextQuestion}
              disabled={isCompleted || selectedAnswer === null}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors font-semibold flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>Next</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
      {showCancelModal && <CancelQuizModal confirmCancelTest={confirmCancelTest} setShowCancelModal={setShowCancelModal} />}
    </div>
  );
}
