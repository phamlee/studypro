"use client";
import { Brain } from "lucide-react";
import HomeMenu from "./home.menu";
import Link from "next/link";
import { useSelector } from "react-redux";
import { ReduxState } from "@/store";

export default function HeaderMain() {
  const user = useSelector((state: ReduxState) => state.auth.user);
  return (
    <nav className="bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {user ? (
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Brain className="w-8 h-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">SkyMoon</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/quiz" className="text-gray-700 hover:text-blue-600 transition-colors">
                Practice
              </Link>
              <Link href="/dashboard" className="text-gray-700 hover:text-blue-600 transition-colors">
                Summary
              </Link>
              <Link href="/contribution" className="text-gray-700 hover:text-blue-600 transition-colors">
                Contribution
              </Link>
              <Link href="/Quiz" className="text-gray-700 hover:text-blue-600 transition-colors">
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
              <div className="flex items-center space-x-2 px-7  ">
                <Brain className="w-8 h-8 text-blue-600" />
                <span className="text-2xl font-bold text-gray-900">SkyMoon</span>
              </div>
              <div className="hidden md:flex items-center space-x-8">
                <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors">
                  Getting Started
                </Link>
                <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors">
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
      </div>
    </nav>
  );
}
