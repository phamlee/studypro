import axios, { CancelTokenSource } from "axios";

const CancelToken = axios.CancelToken;

type CancelTokenRequestHandler = {
  cancelToken?: CancelTokenSource;
  handleRequestCancellation: () => CancelTokenSource;
};

export function createCancelTokenHandler<T extends object>(apiObject: T) {
  const cancelTokenHandler: Record<keyof T, CancelTokenRequestHandler> = {} as Record<keyof T, CancelTokenRequestHandler>;

  Object.getOwnPropertyNames(apiObject).forEach((propertyName) => {
    const cancelTokenRequestHandler: CancelTokenRequestHandler = {
      cancelToken: undefined,
      handleRequestCancellation: () => {
        // Hủy nếu có token cũ
        if (cancelTokenRequestHandler.cancelToken) {
          cancelTokenRequestHandler.cancelToken.cancel(`${propertyName} canceled`);
        }

        // Tạo token mới
        cancelTokenRequestHandler.cancelToken = CancelToken.source();
        return cancelTokenRequestHandler.cancelToken;
      },
    };

    // Gán cho key, ép kiểu string -> keyof T
    cancelTokenHandler[propertyName as keyof T] = cancelTokenRequestHandler;
  });

  return cancelTokenHandler;
}
