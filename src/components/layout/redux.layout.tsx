import ReduxProvider from "@/redux/redux.provider";

export default function ReduxLayout({ children }: { children: React.ReactNode }) {
  return <ReduxProvider>{children}</ReduxProvider>;
}
