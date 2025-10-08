import { useQuery } from "react-query";
import { QUERY_KEY } from "@/common/query-key";
import { ApiResponse, Difficulty, IOptionsQuestion } from "@/constant";
import QuizService, { IPaginationExamQuery } from "@/services/api/quizExam";
import { HookConfig } from "./config";
import { Answer } from "@/components/practice-page";
import { IQuestionSubmission } from "@/app/dashboard/[id]/page";
export interface IQuizExamRequest {
  levelId?: string;
  categoryId?: string;
  subjectId?: string;
}
export interface ISubmission {
  _id: string;
  categories: {
    _id: string;
    name: string;
    topics: string[];
  }[];
  subject: {
    _id: string;
    name: string;
    icon: string;
    color: string;
  }[];
  level: {
    _id: string;
    name: string;
    difficulty: Difficulty;
    amount: number;
    min: number;
  };
  answers: {
    questionId: string;
    selectedAnswer: Answer[];
    isCorrect: false;
    secondsSpent: number;
  }[];
  totalScore: number;
  totalCorrect: number;
  totalQuestions: number;
  timeElapsed: number;
  duration: number;
  endTime: string;
  status: string;
  attempt: number;
  createdAt: string;
  updatedAt: string;
}
export interface ISubmissionDetail {
  _id: string;
  categories: {
    _id: string;
    name: string;
    topics: string[];
  }[];
  subject: {
    _id: string;
    name: string;
    icon: string;
    color: string;
  }[];
  level: {
    _id: string;
    name: string;
    difficulty: Difficulty;
    amount: number;
    min: number;
  };
  answers: IQuestionSubmission[];
  totalScore: number;
  totalCorrect: number;
  totalQuestions: number;
  timeElapsed: number;
  duration: number;
  endTime: string;
  status: string;
  attempt: number;
  createdAt: string;
  updatedAt: string;
}
export interface IQuizSummary {
  totalExams: number;
  totalScore: number;
  avgScore: number;
  totalQuestions: number;
  totalTimeSpent: number;
  totalCorrect: number;
  totalWrong: number;
  lastExams: ISubmission[];
  subjectPerform?: { id: string; amount: number }[];
}
export interface questionHistories {
  question: string;
  id: string;
  options: IOptionsQuestion[];
  answer: IOptionsQuestion[];
  explanation: string;
}
export interface IQuestionHistoryResult {
  question: questionHistories;
  answers: string[];
  categoryName: string;
  subjectName: string;
  date: string;
}
export enum keySort {
  date = "Create",
  correct = "Total Correct",
  question = "Total Questions",
  time = "Time Elapsed",
}

const getQuizSummary = async () => {
  const res: ApiResponse<IQuizSummary> = await QuizService.getSummary();
  return res?.data;
};
const getSummaryHistories = async (queryKey: IPaginationExamQuery) => {
  const res = await QuizService.getSummaryHistories(queryKey);
  return res?.data;
};
const getQuestionHistories = async (queryKey: IPaginationExamQuery) => {
  const res = await QuizService.getQuestionHistories(queryKey);
  return res?.data;
};
const getSubmissionDetail = async (id: string) => {
  const res = await QuizService.getDetail(id);
  return res?.data;
};
const getLastSubmission = async () => {
  const res = await QuizService.getLastExam();
  return res?.data;
};

export const useQuizUser = (query?: IQuizExamRequest) => {
  const { data, isLoading, refetch } = useQuery([QUERY_KEY.quizExams, query], getQuizSummary, HookConfig);
  return {
    isLoading,
    data: data,
    refetch,
  };
};
export const useQuizHistories = (query: IPaginationExamQuery) => {
  const { data, isLoading, refetch } = useQuery(
    [
      QUERY_KEY.quizHistories,
      query.keyword,
      query.subjectId,
      query.sortBy,
      query.sortType,
      query.page,
      query.limit, // ⚡ thêm vào key
    ],
    () => getSummaryHistories(query),
    HookConfig,
  );
  return {
    isLoading,
    items: data?.items || [],
    totalPages: data?.totalPages || 0,
    page: data?.page || 1,
    total: data?.total || 0,
    limit: data?.limit || 24,
    refetch,
  };
};
export const useQuestionHistories = (query: IPaginationExamQuery) => {
  const { data, isLoading, refetch } = useQuery(
    [
      QUERY_KEY.questionHistories,
      query.keyword,
      query.subjectId,
      query.sortBy,
      query.sortType,
      query.page,
      query.limit, // ⚡ thêm vào key
    ],
    () => getQuestionHistories(query),
    HookConfig,
  );
  return {
    isLoading,
    items: data?.items || [],
    totalPages: data?.totalPages || 0,
    page: data?.page || 1,
    total: data?.total || 0,
    limit: data?.limit || 24,
    refetch,
  };
};
export const useLastSummary = () => {
  const { data, isLoading, refetch } = useQuery([QUERY_KEY.lastSummary], getLastSubmission, HookConfig);
  return { isLoading, data, refetch };
};
export const useSummaryDetail = (id: string) => {
  const { data, isLoading, refetch } = useQuery([QUERY_KEY.summaryDetail, id], () => getSubmissionDetail(id), HookConfig);
  return { isLoading, data, refetch };
};
