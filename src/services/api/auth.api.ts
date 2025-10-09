import { createCancelTokenHandler } from "@/utils/utils";
import APIService from "./index";
import { METHOD_TYPE, ApiResponse } from "@/constant";
import { UserData } from "@/redux/authSlice";
export interface LoginPayload {
  username: string;
  password: string;
}
export interface VerifyPayload {
  email: string;
  code: string;
}
export interface SignupPayload {
  email: string;
  password: string;
  name: string;
}
const authApiUrl = `/auth/user`;
const userApi = "/user";
const UserService = {
  login(payload: LoginPayload): Promise<ApiResponse<UserData>> {
    return APIService.request<
      string, // name type
      Record<string, unknown>, // query type
      LoginPayload, // body type
      ApiResponse<UserData>
    >(METHOD_TYPE.POST, authApiUrl + "/login", this.login.name, cancelTokenHandlerObject, {}, payload); // response type
  },

  signup(payload: SignupPayload): Promise<ApiResponse<object>> {
    return APIService.request<
      string, // name type
      Record<string, unknown>, // query type
      SignupPayload, // body type
      ApiResponse<object>
    >(METHOD_TYPE.POST, userApi + "/register", this.signup.name, cancelTokenHandlerObject, {}, payload); // response type
  },

  LogInGoogle() {
    return APIService.request(METHOD_TYPE.GET, authApiUrl + "/google", this.LogInGoogle.name, cancelTokenHandlerObject);
  },

  getUserDetail(token: string): Promise<ApiResponse<UserData>> {
    return APIService.request(METHOD_TYPE.GET, userApi, this.getUserDetail.name, cancelTokenHandlerObject, undefined, undefined, `Bearer ${token}`);
  },

  logOut() {
    return APIService.request(METHOD_TYPE.POST, authApiUrl + "/logout", this.logOut.name, cancelTokenHandlerObject);
  },
  verify(payload: VerifyPayload): Promise<ApiResponse<UserData>> {
    return APIService.request<
      string, // name type
      Record<string, unknown>, // query type
      VerifyPayload, // body type
      ApiResponse<UserData>
    >(METHOD_TYPE.POST, authApiUrl + "/verify", this.verify.name, cancelTokenHandlerObject, {}, payload); // response type
  },
  resendCode(username: string): Promise<ApiResponse<UserData>> {
    return APIService.request(
      METHOD_TYPE.PUT,
      userApi + `/resendCode/${username}`,
      this.resendCode.name,
      cancelTokenHandlerObject,
      undefined,
      undefined,
    );
  },
};

const cancelTokenHandlerObject = createCancelTokenHandler(UserService);

export default UserService;
