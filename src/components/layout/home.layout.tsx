// import Link from "next/link";

import HeaderMain from "../header/header.main";

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <HeaderMain />
      {children}
    </div>
  );
}
