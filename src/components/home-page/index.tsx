import React from "react";
import FooterMain from "../footer/footer.main";
import { BookOpen, Trophy, Clock, Users, CheckCircle, Star, Target, Zap, Calendar, BarChart3 } from "lucide-react";
import SubjectCard from "../card/subject.card";
import AuthMenuGroup from "../menu/auth.group";
import BannerEndHome from "../banner/banner-end.home";

export interface ISubjectCard {
  id: string;
  title: string;
  icon: React.ReactNode;
  examCount: number;
  difficulty: string;
  color: string;
}

const subjects: ISubjectCard[] = [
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
          <AuthMenuGroup />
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
              <SubjectCard key={subject.id.toString()} {...subject} />
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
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
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose StudyPro?</h2>
            <p className="text-lg text-gray-600">Everything you need to succeed in your exams</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 hover:shadow-lg transition-all duration-200 transform hover:scale-105">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Practice Tests</h3>
              <p className="text-gray-600">Comprehensive practice tests with detailed explanations and instant feedback.</p>
            </div>

            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 hover:shadow-lg transition-all duration-200 transform hover:scale-105">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Progress Tracking</h3>
              <p className="text-gray-600">Monitor your improvement with detailed analytics and performance insights.</p>
            </div>

            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-purple-50 to-violet-50 hover:shadow-lg transition-all duration-200 transform hover:scale-105">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Achievements</h3>
              <p className="text-gray-600">Earn badges and unlock achievements as you progress through your studies.</p>
            </div>
          </div>
        </div>
      </div>
      <BannerEndHome />
      <FooterMain />
    </div>
  );
}

// export default App;
