"use client";
import React from "react";
import { Clock, Target, BookOpen, CheckCircle, XCircle, Zap, ChevronsRightIcon } from "lucide-react";
import { LoadingPage } from "../loading";
import { useQuizUser } from "@/hooks/useQuiz";
import { useSelector } from "react-redux";
import { ReduxState } from "@/store";
import { formatDate } from "@/utils/utils";
import Link from "next/link";

interface templateValue {
  _id: string;
  name: string;
  color: string;
  icon: string;
}
const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
};
export default function SummaryOverview() {
  const template = useSelector((state: ReduxState) => state.template.data) as { subjects: templateValue[] };
  const { data, isLoading } = useQuizUser();
  const totalPerformant = data?.subjectPerform?.reduce((sum, s) => sum + s.amount, 0) || 1;
  if (isLoading || !template?.subjects) return <LoadingPage />;
  return (
    <div className="space-y-8">
      {/* Key Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-xl">
          <div className="flex items-center space-x-3 mb-2">
            <BookOpen className="w-6 h-6 text-blue-600" />
            <span className="text-sm font-medium text-blue-800">Total Sessions</span>
          </div>
          <div className="text-3xl font-bold text-blue-900">{data?.totalExams}</div>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-xl">
          <div className="flex items-center space-x-3 mb-2">
            <Target className="w-6 h-6 text-green-600" />
            <span className="text-sm font-medium text-green-800">Average Score</span>
          </div>
          <div className="text-3xl font-bold text-green-900">{Math.floor((data?.avgScore || 0) * 100)}%</div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-6 rounded-xl">
          <div className="flex items-center space-x-3 mb-2">
            <Clock className="w-6 h-6 text-purple-600" />
            <span className="text-sm font-medium text-purple-800">Study Time</span>
          </div>
          <div className="text-3xl font-bold text-purple-900">
            {Math.floor((data?.totalTimeSpent || 0) / 60)}m {(data?.totalTimeSpent || 0) % 60}s
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-6 rounded-xl">
          <div className="flex items-center space-x-3 mb-2">
            <Zap className="w-6 h-6 text-orange-600" />
            <span className="text-sm font-medium text-orange-800">Questions</span>
          </div>
          <div className="text-3xl font-bold text-orange-900">{data?.totalQuestions}</div>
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
              <span className="font-semibold text-green-600">{data?.totalCorrect}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <XCircle className="w-5 h-5 text-red-500" />
                <span className="text-gray-700">Incorrect Answers</span>
              </div>
              <span className="font-semibold text-red-600">{data?.totalWrong}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-green-500 h-3 rounded-full"
                style={{ width: `${((data?.totalCorrect || 0) / (data?.totalQuestions || 1)) * 100}%` }}
              ></div>
            </div>
            <div className="text-center text-sm text-gray-600">
              {Math.round(((data?.totalCorrect || 0) / (data?.totalQuestions || 1)) * 100)}% Accuracy Rate
            </div>
          </div>
        </div>

        <div className="bg-gray-50 p-6 rounded-xl">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Subject Performance</h3>
          <div className="space-y-3">
            {data?.subjectPerform?.map((subject) => {
              const subjectSessions = template?.subjects?.filter((s) => s._id.toString() === subject.id.toString())[0];
              const subjectAvg = (subject.amount / totalPerformant) * 100;
              return (
                <div key={subject.id} className="flex items-center justify-between">
                  <span className="text-gray-700 " style={{ color: subjectSessions.color }}>
                    {subjectSessions.icon + " " + subjectSessions?.name}
                  </span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${subjectAvg}%` }}></div>
                    </div>
                    <span className="font-semibold text-gray-900 w-10">{Math.floor(subjectAvg)}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Performance Trend */}
      <div className="bg-gray-50 p-6 rounded-xl">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Last Submissions</h3>
        <div className="space-y-4">
          {data?.lastExams.map((session) => (
            <div key={session._id} className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${session.status === "submitted" ? "bg-green-500" : "bg-red-500"}`}></div>
                  <h4 className="font-medium text-gray-900">
                    {session.subject.slice(0, 3).map((id) => (
                      <span key={id.name} className="border border-solid rounded-xl ml-1 p-1" style={{ color: id.color }}>
                        {id.name}
                      </span>
                    ))}
                    {session.subject.length > 3 && <span className="ml-1 text-gray-500">...</span>}
                  </h4>
                  <span
                    className="border-1 border-solid rounded-full ml-1 p-2"
                    style={{
                      borderColor: session.status !== "submitted" ? "red" : "green",
                      color: session.status !== "submitted" ? "red" : "green",
                    }}
                  >
                    {session.status !== "submitted" ? "Incomplete" : "Finished"}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium $`}>{session.level.difficulty}</span>
                </div>
                <div className="text-right">
                  <div className={`text-lg font-bold text-blue-600`}>{Math.floor((session.totalCorrect / session.totalQuestions) * 100)}%</div>
                  <div className="text-xs text-gray-500">{formatDate(session.createdAt)}</div>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm text-gray-600">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{formatTime(Math.round(session.duration))} min</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Target className="w-3 h-3" />
                    <span>
                      {session.totalCorrect}/{session.totalQuestions}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Link className="text-blue-600 italic" href={`/dashboard/${session._id}`}>
                      Read more...
                    </Link>
                  </div>
                </div>
                <div className="w-24 bg-gray-200 rounded-full h-1.5">
                  <div
                    className={`h-1.5 rounded-full ${
                      (session.totalCorrect / session.totalQuestions) * 100 >= 90
                        ? "bg-green-500"
                        : (session.totalCorrect / session.totalQuestions) * 100 >= 70
                        ? "bg-yellow-500"
                        : "bg-red-500"
                    }`}
                    style={{ width: `${(session.totalCorrect / session.totalQuestions) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
