"use client";

import { ReduxState } from "@/store";
import { ArrowRight, BarChart3 } from "lucide-react";
import Link from "next/link";
import { useSelector } from "react-redux";

export default function AuthMenuGroup() {
  const user = useSelector((state: ReduxState) => state.auth.user);

  return (
    <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
      {!user ? (
        <>
          <Link
            href={"./quiz"}
            className="bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition-all transform hover:scale-105 font-semibold text-lg shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
          >
            <span>Trial Exam</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href={"/signup"}
            className="bg-white text-gray-700 px-8 py-4 rounded-xl border-2 border-gray-200 hover:border-blue-300 transition-all font-semibold text-lg flex items-center justify-center space-x-2"
          >
            <BarChart3 className="w-5 h-5" />
            <span>Join Free Today</span>
          </Link>
        </>
      ) : (
        <>
          <Link
            href={"./quiz"}
            className="bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition-all transform hover:scale-105 font-semibold text-lg shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
          >
            <span>Start Exam</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href={"./dashboard"}
            className="px-8 py-4 bg-green-600 text-white text-lg font-semibold rounded-lg hover:bg-green-700 transition-all duration-200 transform hover:scale-105 shadow-lg flex items-center space-x-2"
          >
            <BarChart3 className="w-6 h-6" />
            <span>View My Progress</span>
          </Link>
        </>
      )}
    </div>
  );
}
