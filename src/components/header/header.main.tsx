"use client";
import { clearUser } from "@/redux/authSlice";
import { reduxState } from "@/store";
import { Brain, LogIn, LogOut } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function HeaderMain() {
  const user = useSelector((state: reduxState) => state.auth.user);
  useEffect(() => {}, []);
  const dispatch = useDispatch();

  const handleSignOut = () => {
    dispatch(clearUser());
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Brain className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">SkyMoon</span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">
              Practice
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">
              Subjects
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">
              Progress
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">
              Resources
            </a>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-3">
                  <Link
                    href={"./account"}
                    className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors"
                  >
                    <div className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span>{user.name}</span>
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors"
                  >
                    <LogOut className="h-4 w-4 mr-1" />
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <Link href={"./signin"} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                    <LogIn className="w-4 h-4 inline-block mr-2" />
                    Sign in
                  </Link>
                  <Link
                    href={"./signup"}
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
