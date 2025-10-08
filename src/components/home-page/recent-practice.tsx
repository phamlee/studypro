"use client";
import { ReduxState } from "@/store";
import { CheckCircle, Clock, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { formatTimeAgo, getLocalSubmission, LocalSubmission } from "@/utils/utils";
import RecentBanner from "../banner/recent.banner";

export default function RecentPractice() {
  const [exam, setExam] = useState<LocalSubmission[] | null>();
  const user = useSelector((state: ReduxState) => state.auth.user);
  useEffect(() => {
    if (!user) {
      const submissions = getLocalSubmission();
      setExam(submissions);
    }
  }, [user]);
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className={`grid grid-cols-1 ${(user || exam) && "lg:grid-cols-2"} gap-12`}>
          {user ? (
            <RecentBanner />
          ) : (
            exam?.length && (
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">Recent Practice</h3>
                  <Clock className="w-6 h-6 text-gray-400" />
                </div>
                <div className="space-y-4">
                  {exam?.map((exam, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 mb-1">{formatTimeAgo(exam?.endTime)}</h4>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl font-bold text-green-600">
                          {(exam?.totalCorrect * 100) / (exam?.totalQuestions || exam?.totalCorrect)}%
                        </span>
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          )}
          <div className="bg-gradient-to-br from-green-500 to-blue-600 rounded-2xl p-8 text-white">
            <div className="flex items-center mb-6">
              <Star className="w-6 h-6 mr-3" />
              <h3 className="text-2xl font-bold">Study Tips</h3>
            </div>
            <div className="space-y-4">
              <div className="bg-white/10 rounded-lg p-4">
                <h4 className="font-semibold mb-2">📚 Active Learning</h4>
                <p className="text-white/90">Take practice tests regularly to identify weak areas and track improvement.</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <h4 className="font-semibold mb-2">⏰ Time Management</h4>
                <p className="text-white/90">Set specific study sessions and stick to your schedule for consistent progress.</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <h4 className="font-semibold mb-2">🎯 Focus Areas</h4>
                <p className="text-white/90">Concentrate on subjects where you scored lowest to maximize improvement.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
