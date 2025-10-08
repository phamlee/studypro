export const NamePage = "SkyMoon";

export interface User {
  name: string;
  email: string;
  joinDate: string;
  avatar?: string;
}
export enum METHOD_TYPE {
  POST = "POST",
  GET = "GET",
  PUT = "PUT",
  DELETE = "DELETE",
  PATCH = "PATCH",
}
export interface ApiResponse<T> {
  success: boolean;
  timestamp: string;
  path: string;
  data?: T;
  message?: string;
  code?: number;
}
export interface ErrorResponse {
  statusCode: number; // HTTP status code (400, 401, 500, ...)
  message: string; // Thông điệp lỗi chính
  errors?: string[]; // Danh sách lỗi chi tiết (nếu có)
  timestamp?: string; // Thời gian xảy ra lỗi
  path?: string; // Endpoint bị lỗi
}

export enum AllTypeDefault {
  general = "general",
  mixed = "mixed",
}
export interface IOptionsQuestion {
  key: string;
  value: string;
}
export enum Difficulty {
  easy = "easy",
  medium = "medium",
  hard = "hard",
}
export interface IUserAnswer {
  questionId: string; // ObjectId dưới dạng string
  selected: string[]; // các key được chọn
  isCorrect: boolean;
  secondsSpent?: number;
}
export interface ISubmission {
  categories?: string[];
  subject?: string[];
  level?: Difficulty;
  answers?: IUserAnswer[];
  totalScore?: number;
  totalCorrect?: number;
  totalQuestions?: number;
  timeElapsed?: number;
  duration?: number; // minute do practice
  endTime?: Date;
  status?: string;
  attempt?: number;
}

export interface IQuizResult {
  questionId: string;
  selectedAnswer: string[];
  secondsSpent: number;
  isCorrect: boolean;
  correctAnswer: IOptionsQuestion[];
  explanation: string;
}
export interface IQuizResultResponse {
  results: IQuizResult[];
  submission: ISubmission;
}
export const localStorageSubmission = "LocalStorage_Submission";
