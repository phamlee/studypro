import { store } from "@/store";
// import { setTemplate, setPriceGroup } from "./templateSlice";
import { UserData } from "./authSlice";
// import TemplateService from "@/services/api/template.api";

export default class ReduxService {
  static dispatch = store.dispatch;

  static getState = store.getState;

  static getUser(): UserData | null {
    return store.getState().auth.user;
  }

  static getBearerToken(): string | null {
    const token = store.getState().auth.token;
    return token ? `Bearer ${token}` : null;
  }

  // static getBearerRefreshToken(): string | null {
  //   const user = this.getUser();
  //   return user ? `Bearer ${user.refreshToken}` : null;
  // }

  //   static async loadTemplates() {
  //     const res = await TemplateService.getAll();
  //     this.dispatch(setTemplate(res));
  //   }

  //   static async loadPriceGroups() {
  //     const res = await TemplateService.getForAdmin();
  //     this.dispatch(setPriceGroup(res));
  //   }
}
