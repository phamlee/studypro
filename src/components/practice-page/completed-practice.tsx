"use client";

import { CheckCircle, XCircle, ArrowLeft, Award, Clock, RefreshCw, BarChart3 } from "lucide-react";
import { IQuestion } from ".";
import { Difficulty, IQuizResult } from "@/constant";
import { capitalize } from "@/utils/utils";
import HeaderMain from "../menu/client-menu";
import Link from "next/link";
interface CompletedPracticeProps {
  results: IQuizResult[] | null;
  correctAnswers: number;
  restartTest: () => void;
  timeElapsed: number;
  inCorrectAnswers?: number;
  questions: IQuestion[];
  isSign: boolean;
}

export default function CompletedPractice({
  inCorrectAnswers,
  correctAnswers = 0,
  restartTest,
  timeElapsed = 0,
  questions = [],
  results,
  isSign,
}: CompletedPracticeProps) {
  const score = Math.round((correctAnswers / questions.length) * 100);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };
  return (
    <div>
      <HeaderMain />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Results Header */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Test Completed!</h1>
              <p className="text-gray-600">Here&rsquo;s how you performed</p>
            </div>

            {/* Score Overview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              <div className="text-center p-4 bg-blue-50 rounded-xl">
                <div className="text-3xl font-bold text-blue-600 mb-1">{score}%</div>
                <div className="text-sm text-gray-600">Overall Score</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-xl">
                <div className="text-3xl font-bold text-green-600 mb-1">{correctAnswers}</div>
                <div className="text-sm text-gray-600">Correct</div>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-xl">
                <div className="text-3xl font-bold text-red-600 mb-1">{inCorrectAnswers}</div>
                <div className="text-sm text-gray-600">Incorrect</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <div className="text-3xl font-bold text-gray-600 mb-1">{formatTime(timeElapsed)}</div>
                <div className="text-sm text-gray-600">Time Taken</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={restartTest}
                className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center space-x-2"
              >
                <RefreshCw className="w-5 h-5" />
                <span>Retake Test</span>
              </button>
              {isSign && (
                <Link
                  href={"./dashboard"}
                  className="px-8 py-4 bg-green-600 text-white text-lg font-semibold rounded-lg hover:bg-green-700 transition-all duration-200 transform hover:scale-105 shadow-lg flex items-center space-x-2"
                >
                  <BarChart3 className="w-6 h-6" />
                  <span>View My Progress</span>
                </Link>
              )}
              <Link
                href="/"
                className="bg-gray-600 text-white px-6 py-3 rounded-xl hover:bg-gray-700 transition-colors font-semibold flex items-center justify-center space-x-2"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Home</span>
              </Link>
            </div>
          </div>

          {/* Detailed Results */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Question Review</h2>
            <div className="space-y-4">
              {questions.map((question, index) => {
                const answer = results?.find((result) => result.questionId === question._id);
                const keysCorrect = answer?.correctAnswer.map((ans) => ans.key) || [];
                const isCorrect = answer?.isCorrect ?? false;
                const selectedAnswerOptions = answer?.selectedAnswer;

                return (
                  <div
                    key={question._id}
                    className={`border ${answer?.selectedAnswer.length ? "border-gray-200" : "border-orange-500"} rounded-xl p-6`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="text-sm font-semibold text-gray-500">Question {index + 1}</span>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              question.level === Difficulty.hard
                                ? "bg-red-100 text-red-800"
                                : question.level === Difficulty.medium
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-green-100 text-green-800"
                            }`}
                          >
                            {capitalize(question.level || Difficulty.easy)}
                          </span>
                          {!answer?.selectedAnswer.length && (
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">Unanswered</span>
                          )}
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-3">{question.question}</h3>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-orange-400">
                          <Clock className="inline-block w-6 h-6 mr-1 " /> {formatTime(answer?.secondsSpent || 0)}
                        </span>
                        {isCorrect ? <CheckCircle className="w-6 h-6 text-green-500" /> : <XCircle className="w-6 h-6 text-red-500" />}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                      {question.options.map((option, optionIndex) => (
                        <div
                          key={optionIndex}
                          className={`p-3 rounded-lg border-2 ${
                            keysCorrect.includes(option.key)
                              ? "border-green-500 bg-green-50"
                              : selectedAnswerOptions?.includes(option.key)
                              ? "border-red-500 bg-red-50"
                              : "border-gray-200 bg-gray-50"
                          }`}
                        >
                          <div className="flex items-center space-x-2">
                            <span className="text-gray-700 font-bold">{String.fromCharCode(65 + optionIndex)}.</span>
                            <span className="text-gray-900">{option.value}</span>
                            {keysCorrect.includes(option.key) && selectedAnswerOptions?.includes(option.key) && (
                              <CheckCircle className="w-4 h-4 text-green-500 ml-auto" />
                            )}
                            {/* {!selectedAnswerOptions?.includes(option.key) && keysCorrect.includes(option.key) && (
                              <XCircle className="w-4 h-4 text-red-500 ml-auto" />
                            )} */}
                            {selectedAnswerOptions?.includes(option.key) && !keysCorrect.includes(option.key) && (
                              <XCircle className="w-4 h-4 text-red-500 ml-auto" />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-2">Explanation:</h4>
                      <p className="text-blue-800">{answer?.explanation}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
