import { useQuery } from "react-query";
import { QUERY_KEY } from "@/common/query-key";
import { ApiResponse, Difficulty } from "@/constant";
import QuizService from "@/services/api/quizExam";
import { HookConfig } from "./config";
import { Answer } from "@/components/practice-page";
export interface IQuizExamRequest {
  levelId?: string;
  categoryId?: string;
  subjectId?: string;
}
const getQuizSummary = async () => {
  const res: ApiResponse<IQuizSummary> = await QuizService.getSummary();
  return res?.data;
};
export interface IQuizSummary {
  totalExams: number;
  totalScore: number;
  avgScore: number;
  totalQuestions: number;
  totalTimeSpent: number;
  totalCorrect: number;
  totalWrong: number;
  lastExams: {
    _id: string;
    categories: {
      _id: string;
      name: string;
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
  }[];
  subjectPerform?: { id: string; amount: number }[];
}
export const useQuizUser = (query?: IQuizExamRequest) => {
  const { data, isLoading, refetch } = useQuery([QUERY_KEY.quizExams, query], getQuizSummary, HookConfig);
  return {
    isLoading,
    data: data,
    refetch,
  };
};
