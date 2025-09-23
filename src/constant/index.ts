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
export interface Response<T> {
  success: boolean;
  timestamp: string;
  path: string;
  data: T;
  message?: string;
  code?: number;
}
