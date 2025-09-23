"use client";
import React, { useState } from "react";
import FooterMain from "../footer/footer.main";
import { BookOpen, Trophy, Clock, Users, BarChart3, ArrowRight, CheckCircle, Star, Target, Zap, Calendar } from "lucide-react";
import Link from "next/link";
import { useSelector } from "react-redux";
import { reduxState } from "@/store";

interface SubjectCard {
  id: string;
  title: string;
  icon: React.ReactNode;
  examCount: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  color: string;
}

const subjects: SubjectCard[] = [
  {
    id: "math",
    title: "Mathematics",
    icon: <Target className="w-8 h-8" />,
    examCount: 156,
    difficulty: "Intermediate",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: "science",
    title: "Science",
    icon: <Zap className="w-8 h-8" />,
    examCount: 89,
    difficulty: "Advanced",
    color: "from-green-500 to-green-600",
  },
  {
    id: "english",
    title: "English",
    icon: <BookOpen className="w-8 h-8" />,
    examCount: 124,
    difficulty: "Beginner",
    color: "from-purple-500 to-purple-600",
  },
  {
    id: "history",
    title: "History",
    icon: <Calendar className="w-8 h-8" />,
    examCount: 67,
    difficulty: "Intermediate",
    color: "from-orange-500 to-orange-600",
  },
];

const stats = [
  { label: "Practice Exams", value: "500+", icon: <BookOpen className="w-6 h-6" /> },
  { label: "Active Students", value: "10K+", icon: <Users className="w-6 h-6" /> },
  { label: "Success Rate", value: "94%", icon: <Trophy className="w-6 h-6" /> },
  { label: "Study Hours", value: "50K+", icon: <Clock className="w-6 h-6" /> },
];

const recentExams = [
  { title: "Algebra Fundamentals", score: 87, date: "2 days ago", difficulty: "Intermediate" },
  { title: "Biology Chapter 5", score: 92, date: "1 week ago", difficulty: "Advanced" },
  { title: "Grammar Basics", score: 78, date: "1 week ago", difficulty: "Beginner" },
];

export default function HomePage() {
  const user = useSelector((state: reduxState) => state.auth.user);
  const [activeSubject, setActiveSubject] = useState<string | null>(null);

  return (
    <div>
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Master Your Exams with
            <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent"> Confidence</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Practice with thousands of exam questions, track your progress, and boost your performance with our intelligent study platform designed
            for student success.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            {!user ? (
              <>
                <Link
                  href={"./quiz"}
                  className="bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition-all transform hover:scale-105 font-semibold text-lg shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
                >
                  <span>Start Free Practice</span>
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
              <Link
                href={"./quiz"}
                className="bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition-all transform hover:scale-105 font-semibold text-lg shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
              >
                <span>Start Practice</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            )}
          </div>
          Stats
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-2 text-blue-600">{stat.icon}</div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Subject</h2>
            <p className="text-xl text-gray-600">Select from our comprehensive collection of practice exams</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {subjects.map((subject) => (
              <div
                key={subject.id}
                className={`bg-gradient-to-br ${
                  subject.color
                } rounded-2xl p-6 text-white cursor-pointer transform transition-all hover:scale-105 hover:shadow-xl ${
                  activeSubject === subject.id ? "scale-105 shadow-xl" : ""
                }`}
                onMouseEnter={() => setActiveSubject(subject.id)}
                onMouseLeave={() => setActiveSubject(null)}
              >
                <div className="flex items-center justify-between mb-4">
                  {subject.icon}
                  <span className="text-sm bg-white/20 px-3 py-1 rounded-full font-medium">{subject.examCount} exams</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{subject.title}</h3>
                <p className="text-white/90 mb-4 font-medium">{subject.difficulty}</p>
                <button className="w-full bg-white/20 text-white py-2 rounded-lg hover:bg-white/30 transition-colors font-medium flex items-center justify-center space-x-2">
                  <span>Start Practice</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            Recent Exams
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Recent Practice</h3>
                <Clock className="w-6 h-6 text-gray-400" />
              </div>
              <div className="space-y-4">
                {recentExams.map((exam, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1">{exam.title}</h4>
                      <p className="text-sm text-gray-500">
                        {exam.date} • {exam.difficulty}
                      </p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl font-bold text-green-600">{exam.score}%</span>
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 text-blue-600 font-semibold py-3 border border-blue-200 rounded-xl hover:bg-blue-50 transition-colors">
                View All Practice Sessions
              </button>
            </div>
            Study Tips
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
      {!user && (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-green-600">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Ace Your Next Exam?</h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Join thousands of students who have improved their grades with our comprehensive practice platform.
            </p>
            <Link
              href={"/signin"}
              className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Get Started Today - It&apos;s Free!
            </Link>
          </div>
        </section>
      )}
      <FooterMain />
    </div>
  );
}

// export default App;
