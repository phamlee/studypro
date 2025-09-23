import { createCancelTokenHandler } from "@/utils/utils";
import APIService from "./index";
import { METHOD_TYPE, Response } from "@/constant";
import { UserData } from "@/redux/authSlice";
import { responseLogin } from "@/fakedata";
export interface LoginPayload {
  email: string;
  password: string;
}
export interface SignupPayload {
  email: string;
  password: string;
  name: string;
}
const apiUrl = `/auth`;
const UserService = {
  login(payload: LoginPayload): Promise<Response<UserData>> {
    return responseLogin();
    // return APIService.request<
    //   string, // name type
    //   Record<string, unknown>, // query type
    //   LoginPayload, // body type
    //   Response<UserData>
    // >(METHOD_TYPE.POST, apiUrl + "/login", this.login.name, cancelTokenHandlerObject, {}, payload); // response type
  },

  signup(payload: SignupPayload): Promise<Response<object>> {
    return APIService.request<
      string, // name type
      Record<string, unknown>, // query type
      SignupPayload, // body type
      Response<object>
    >(METHOD_TYPE.POST, apiUrl + "/signup", this.signup.name, cancelTokenHandlerObject, {}, payload); // response type
  },
};

const cancelTokenHandlerObject = createCancelTokenHandler(UserService);

export default UserService;
