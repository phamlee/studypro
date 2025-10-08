export const HookConfig = {
  retry: 1,
  refetchOnWindowFocus: false,
  refetchOnReconnect: false,
  staleTime: 1000 * 60, // luôn stale → subject mới thì gọi API
  cacheTime: 1000 * 60 * 5, // giữ cache 5 phút (tuỳ chỉnh)
  keepPreviousData: true,
};
