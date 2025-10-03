"use client";
import { Brain } from "lucide-react";
import HomeMenu from "./home.menu";
import Link from "next/link";
import { useSelector } from "react-redux";
import { ReduxState } from "@/store";
import { usePathname } from "next/navigation";
// import LanguageSelector from "../language";

export default function HeaderMain() {
  const user = useSelector((state: ReduxState) => state.auth.user);
  const pathname = usePathname();

  const linkClass = (href: string) =>
    pathname === href
      ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1 transition-colors"
      : "text-gray-700 hover:text-blue-600 transition-colors";
  return (
    <nav className="bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {user ? (
          <div className="flex justify-between items-center h-16">
            <Link href={"/"} className="flex items-center space-x-2">
              <Brain className="w-8 h-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">SkyMoon</span>
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/quiz" className={linkClass("/quiz")}>
                Practice
              </Link>
              <Link href="/dashboard" className={linkClass("/dashboard")}>
                Summary
              </Link>
              <Link href="/contribution" className={linkClass("/contribution")}>
                Contribution
              </Link>
              <Link href="/resources" className={linkClass("/resources")}>
                Resources
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-4">
                <HomeMenu />
              </div>
            </div>
          </div>
        ) : (
          <div className="flex justify-between items-center h-16">
            <div className="flex justify-between items-center h-16">
              <Link href={"/"} className="flex items-center space-x-2 px-7  ">
                <Brain className="w-8 h-8 text-blue-600" />
                <span className="text-2xl font-bold text-gray-900">SkyMoon</span>
              </Link>
              <div className="hidden md:flex items-center space-x-8">
                <Link href="/started" className={linkClass("/started")}>
                  Getting Started
                </Link>
                <Link href="/about" className={linkClass("/about")}>
                  About
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-4">
                <HomeMenu />
              </div>
            </div>
          </div>
        )}
        {/* <LanguageSelector variant="compact" /> */}
      </div>
    </nav>
  );
}
