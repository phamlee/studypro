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
