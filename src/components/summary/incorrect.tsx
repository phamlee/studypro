"use client";
import React, { useState } from "react";
import { Brain, CheckCircle, XCircle } from "lucide-react";
import SearchBox from "../search-box";
import { IPaginationExamQuery } from "@/services/api/quizExam";
import Pagination, { LIMITS, LimitType } from "../pagination";
import { useSelector } from "react-redux";
import { ReduxState } from "@/store";
import { useQuestionHistories } from "@/hooks/useQuiz";
import { LoadingPage } from "../loading";
import { formatDate } from "@/utils/utils";

const queryInit: IPaginationExamQuery = {
  page: 1,
  limit: LIMITS[0],
};

export default function IncorrectSubmission() {
  const [query, setQuery] = useState(queryInit);
  const [selectedSubject, setSelectedSubject] = useState<string>();
  const template = useSelector((state: ReduxState) => state.template.data) as { subjects: { _id: string; name: string }[] };

  const { isLoading, items, page, totalPages, limit } = useQuestionHistories(query);
  if (isLoading) return <LoadingPage />; //   const handleSort = (value: string) => {

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 text-black">
        <div className="flex-1">
          <SearchBox onSearch={(key) => setQuery((prev) => ({ ...prev, keyword: key }))} search={query.keyword || ""} />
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
        <div className="border border-gray-300 rounded-lg flex"></div>
      </div>
      {/* Incorrect Questions List */}
      <div className="space-y-6">
        {items.map(({ question, answers, date, categoryName, subjectName }, index) => (
          <div key={question.id + index} className="bg-white border border-red-200 rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="text-sm font-medium text-gray-600">
                    <b className="text-200">{subjectName} -</b> {categoryName}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{question.question}</h3>
              </div>
              <div className="text-sm text-gray-500">{formatDate(date)}</div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="flex-col gap-8 mb-4 bg-red-50 p-4 rounded-lg border border-red-200">
                <span className="text-sm font-medium text-red-800">Your Answer</span>
                {question.options.map(
                  ({ key, value }, index) =>
                    answers.includes(key) && (
                      <div key={index} className="pt-1">
                        <div className="flex items-center space-x-2">
                          {question.answer.map(({ key: correct }) => correct).includes(key) ? (
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          ) : (
                            <XCircle className="w-4 h-4 text-red-500" />
                          )}
                          <p className="text-red-900">{value}</p>
                        </div>
                      </div>
                    ),
                )}
              </div>
              <div className="flex-col gap-8 mb-4 bg-green-50 p-4 rounded-lg border border-green-200">
                <span className="text-sm font-medium text-green-800">Correct Answer</span>
                {question.answer.map(({ value }, index) => (
                  <div key={index} className="pt-1">
                    <div className="flex items-center space-x-2 ">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <p className="text-green-900">{value}</p>
                    </div>
                  </div>
                ))}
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
      </div>{" "}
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
