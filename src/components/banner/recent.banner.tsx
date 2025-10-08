"use client";
import { useLastSummary } from "@/hooks/useQuiz";
import { CheckCircle, Clock } from "lucide-react";
import { LoadingIcon } from "../loading";
import { formatTimeAgo } from "@/utils/utils";
import Link from "next/link";
export default function RecentBanner() {
  const { data, isLoading } = useLastSummary();
  if (isLoading) return <LoadingIcon />;
  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-gray-900">Recent Practice</h3>
        <Clock className="w-6 h-6 text-gray-400" />
      </div>
      <div className="space-y-4 mb-7">
        {data?.map((exam, index) => (
          <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
            <div className="flex-1">
              {exam.subject.slice(0, 3).map((subject, index) => (
                <b key={subject._id} className="font-semibold text-gray-900 mb-1">
                  {index === Math.min(exam.subject.length, 3) - 1 ? subject.name : subject.name + ", "}
                </b>
              ))}
              {exam.subject.length > 3 && <span className="font-semibold text-gray-900 mb-1">...</span>}
              <p className="text-sm text-gray-500">
                {formatTimeAgo(exam.createdAt)} • {exam.level.difficulty}
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-2xl font-bold text-green-600">{exam.totalScore}%</span>
              <CheckCircle className="w-5 h-5 text-green-500" />
            </div>
          </div>
        ))}
      </div>
      <div className="w-full mt-6 text-blue-600 font-semibold p-3 transition-colors text-center">
        <Link
          className="w-full mt-6 text-blue-600 font-semibold p-3 border border-blue-200 rounded-xl hover:bg-blue-50 transition-colors"
          href="/dashboard"
        >
          View All Practice Sessions
        </Link>
      </div>
    </div>
  );
}
