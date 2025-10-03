import { store } from "@/store";
import { UserData } from "./authSlice";
import ConfigService from "@/services/api/config.api";
import { setTemplate } from "./templateSlice";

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
  static async loadTemplates() {
    const state = this.getState();
    const templateState = state.template;
    const now = Date.now();

    // Nếu đã fetch trong vòng 1 ngày thì return cache
    if (templateState.lastFetched && now - templateState.lastFetched < 24 * 60 * 60 * 1000) {
      return templateState.data;
    }

    // Ngược lại gọi API
    const res = await ConfigService.getTemplate();
    if (res?.data) this.dispatch(setTemplate(res?.data || null));
    return res.data;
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
