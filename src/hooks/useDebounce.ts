import { useEffect, useState } from "react";

interface UseDebounceOptions {
  delay?: number; // Thời gian chờ (ms)
  triggerOnMount?: boolean; // Có "emit" ngay giá trị ban đầu khi mount không
  ignoreEmpty?: boolean; // Nếu true thì bỏ qua "" liên tục
}

export function useDebounce<T>(value: T, { delay = 500, triggerOnMount = false, ignoreEmpty = false }: UseDebounceOptions = {}): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(() => {
    // Nếu triggerOnMount thì lấy value luôn, còn không thì để giá trị ban đầu undefined
    return triggerOnMount ? value : ("" as unknown as T);
  });

  useEffect(() => {
    // Nếu ignoreEmpty thì không set khi value === ""
    if (ignoreEmpty && (value as unknown as string) === "" && debouncedValue === ("" as unknown as T)) {
      return;
    }

    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay, ignoreEmpty, triggerOnMount, debouncedValue]);

  return debouncedValue;
}
