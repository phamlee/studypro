import { HeaderMainClient } from "../header/header.client";

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <HeaderMainClient />
      {children}
    </div>
  );
}
