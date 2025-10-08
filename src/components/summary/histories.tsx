"use client";
import React, { useState } from "react";
import { keySort, useQuizHistories } from "@/hooks/useQuiz";
import { IPaginationExamQuery } from "@/services/api/quizExam";
// import SearchBox from "../search-box";
import { useSelector } from "react-redux";
import { ReduxState } from "@/store";
import { ArrowDownAzIcon, ArrowUpAZIcon, Calendar, CheckCircle, Clock, XCircle } from "lucide-react";
import { LoadingPage } from "../loading";
import { formatDate, getDifficultyColor, getScoreColor } from "@/utils/utils";
import Pagination, { LIMITS, LimitType } from "../pagination";
import Link from "next/link";
const queryInit: IPaginationExamQuery = {
  page: 1,
  limit: LIMITS[0],
};

export default function SummaryHistories() {
  const [query, setQuery] = useState(queryInit);
  const [selectedSubject, setSelectedSubject] = useState<string>();
  const template = useSelector((state: ReduxState) => state.template.data) as { subjects: { _id: string; name: string }[] };

  const { isLoading, items, page, totalPages, limit } = useQuizHistories(query);
  const handleSort = (value: string) => {
    if (query?.sortBy !== value) setQuery((prev) => ({ ...prev, sortBy: value as keySort }));
    return true;
  };
  const handleSortType = () => {
    setQuery((prev) => ({ ...prev, sortType: query.sortType === 1 ? -1 : 1 }));
  };
  if (isLoading) return <LoadingPage />;
  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 text-black">
        <div className="flex-1">
          {/* <SearchBox onSearch={(key) => setQuery((prev) => ({ ...prev, keyword: key }))} search={query.keyword || ""} /> */}
        </div>
        <select
          value={selectedSubject}
          onChange={({ target }) => {
            const value = target.value === "All" ? undefined : target.value;
            setSelectedSubject(value);
            setQuery((prev) => ({ ...prev, subjectId: value }));
          }}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option key={0} value={undefined}>
            All
          </option>
          {template?.subjects?.map((subject) => (
            <option key={subject._id} value={subject._id}>
              {subject.name}
            </option>
          ))}
        </select>
        <div className="border border-gray-300 rounded-lg flex">
          <select
            defaultValue={query.sortBy}
            onChange={({ target }) => handleSort(target.value)}
            className="appearance-none px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {Object.entries(keySort).map(([key, value]) => (
              <option key={key} value={key}>
                {value}
              </option>
            ))}
          </select>
          <button onClick={handleSortType} className="">
            {query?.sortType === 1 ? <ArrowUpAZIcon /> : <ArrowDownAzIcon />}
          </button>
        </div>
      </div>

      {/* Sessions List */}
      <div className="space-y-4">
        {items.map((session) => (
          <div key={session._id} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {session.subject.slice(0, 3).map((sub, index) => {
                    if (index >= 3 - 1 || index == session.subject.length - 1) return sub.name;
                    return sub.name + ", ";
                  })}
                  {session.subject.length > 3 && <span className="ml-1 text-gray-500">...</span>}
                </h3>

                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(session.createdAt)}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{session.timeElapsed} min</span>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(session.level.difficulty)}`}>
                    {session.level.difficulty}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-2xl font-bold ${getScoreColor((session.totalScore / session.totalQuestions) * 100)}`}>
                  {Math.floor((session.totalScore / session.totalQuestions) * 100)}%
                </div>
                <div className="text-sm text-gray-600">
                  {session.totalCorrect}/{session.totalQuestions}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex flex-wrap gap-2 max-w-[60%]">
                {session.categories.slice(0, 5).map((category) =>
                  category.topics.slice(0, 1).map((topic) => (
                    <span key={topic} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                      {topic}
                    </span>
                  )),
                )}
                {session.categories.length > 10 && <span className="ml-1 text-gray-500">...</span>}
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-sm text-green-600">{session.totalCorrect} correct</span>
                <XCircle className="w-4 h-4 text-red-500" />
                <span className="text-sm text-red-600">{session.totalQuestions - session.totalCorrect} incorrect</span>
              </div>
            </div>
            <div className="flex items-center justify-center p-3">
              <Link
                className="flex items-center space-x-2 px-3 py-2 text-sm font-bold text-white bg-blue-400 hover:bg-blue-700 rounded-md transition-colors"
                href={`dashboard/${session._id}`}
              >
                Read more
              </Link>
            </div>
          </div>
        ))}
      </div>
      <Pagination
        page={query.page || page}
        totalPages={totalPages}
        limit={(query.limit || limit) as LimitType}
        onChangePage={(newPage: number) => {
          setQuery((prev) => ({ ...prev, page: newPage }));
        }}
        onChangeLimit={
          totalPages * limit > LIMITS[0]
            ? (newLimit: number) => {
                setQuery((prev) => ({ ...prev, limit: newLimit, page: 1 }));
              }
            : undefined
        }
      />
    </div>
  );
}
