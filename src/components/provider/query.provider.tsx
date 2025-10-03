"use client";

import { QueryClient, QueryClientProvider } from "react-query";
import { ReactNode, useEffect, useState } from "react";
import ReduxService from "@/redux";

export default function ReactQueryProvider({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  useEffect(() => {
    ReduxService.loadTemplates();
  }, []);
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
