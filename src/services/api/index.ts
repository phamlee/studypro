import QueryString from "query-string";
import { METHOD_TYPE } from "@/constant";
import { showNotificationError } from "@/components/notification/notificationFc";
import ReduxService from "@/redux";
import { BaseAPI } from "./BaseAPI";
import { AxiosRequestConfig, CancelTokenSource, isAxiosError } from "axios";
import { store } from "@/store";
import { clearUser, setAccessToken } from "@/redux/authSlice";

// Cancel token handler type
interface CancelTokenRequestHandler {
  cancelToken?: CancelTokenSource;
  handleRequestCancellation: () => CancelTokenSource;
}
type CancelTokenHandler<T extends string> = Record<T, CancelTokenRequestHandler>;

async function refreshAccessToken(): Promise<string | null> {
  try {
    // Gọi API refresh token (cookie HTTP-only sẽ tự gửi)
    const res = await BaseAPI.post<{ data: { accessToken: string } }>("/auth/user/refresh", {}, { withCredentials: true });
    const newToken = res.data.data.accessToken;

    // Lưu vào redux (memory only)
    store.dispatch(setAccessToken(newToken));

    return newToken;
  } catch (err) {
    console.error("❌ Refresh token failed:", err);
    store.dispatch(clearUser());
    return null;
  }
}

export default class APIService {
  static async request<
    T extends string = string, // Tên api (key của cancelTokenHandlerObject)
    Q extends Record<string, unknown> = Record<string, unknown>, // Query object
    B = unknown, // Body type
    R = unknown, // Response type
  >(
    method: METHOD_TYPE,
    apiUrl: string,
    name: T,
    cancelTokenHandlerObject?: CancelTokenHandler<T>,
    query?: Q,
    body?: B,
    token: string | null = null,
    header: Record<string, string> = {},
    cookiesEnabled: boolean = false,
  ): Promise<R> {
    const AUTH_TOKEN = token || ReduxService.getBearerToken();

    let url = apiUrl;
    if (query) {
      url = url + "?" + QueryString.stringify(query);
    }

    const config: AxiosRequestConfig<B> = {
      method,
      url,
      headers: {},
    };
    if (apiUrl.includes("auth") || cookiesEnabled) config.withCredentials = true;

    if (cancelTokenHandlerObject) {
      config.cancelToken = cancelTokenHandlerObject[name].handleRequestCancellation().token;
    }

    if (AUTH_TOKEN) {
      config.headers = {
        Authorization: AUTH_TOKEN,
      };
    }

    if (body) {
      config.data = body;
    }

    if (header && Object.keys(header).length > 0) {
      config.headers = { ...config.headers, ...header };
    }

    return BaseAPI.request<R>(config)
      .then((response) => response.data)
      .catch(async (error) => {
        if (!error.response) {
          showNotificationError("Lỗi kết nối mạng");
          throw new Error("Network Error");
        }

        if (error.response.status === 403) {
          showNotificationError("Your session has expired. Please sign in again to continue");
        } else if (error.response.status === 401) {
          if (apiUrl.includes("login") || apiUrl.includes("/auth")) throw error;
          const newToken = await refreshAccessToken();
          if (newToken) {
            // Retry request with new token
            config.headers = { ...config.headers, Authorization: "Bearer " + newToken };
            try {
              const retryRes = await BaseAPI.request<R>(config);
              return retryRes.data;
            } catch (retryError) {
              console.error("❌ Retry after refresh failed", retryError);
              showNotificationError("Phiên đăng nhập không hợp lệ. Vui lòng đăng nhập lại");
              throw retryError;
            }
          } else {
            showNotificationError("Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại");
            throw error;
          }
        } else if (error.status === 500) {
          showNotificationError("Lỗi Cập nhật");
          showNotificationError(error.response?.data?.message);
        } else if (!error.message?.includes("canceled")) {
          showNotificationError(error.response?.data?.message);
        }

        throw error; // ✅ luôn throw error thay vì return false
      });
  }
}

export function getAxiosErrorMessage(err: unknown): string {
  if (isAxiosError(err)) {
    const errShow = err.response?.data?.message || err.message;
    if (typeof errShow !== "string") return "Server err";
    return errShow;
  }
  if (err instanceof Error) {
    return err.message;
  }
  return "Unknown error";
}
