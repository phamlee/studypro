import React from "react";
import FooterMain from "../footer/footer.main";
import { BookOpen, Trophy, Clock, Users, Target, BarChart3 } from "lucide-react";
import AuthMenuGroup from "../menu/auth.group";
import BannerEndHome from "../banner/banner-end.home";
import { NamePage } from "@/constant";
import SliderBanner from "./slider.banner";
import RecentPractice from "./recent-practice";

const stats = [
  { label: "Practice Exams", value: "500+", icon: <BookOpen className="w-6 h-6" /> },
  { label: "Active Students", value: "10K+", icon: <Users className="w-6 h-6" /> },
  { label: "Success Rate", value: "94%", icon: <Trophy className="w-6 h-6" /> },
  { label: "Study Hours", value: "50K+", icon: <Clock className="w-6 h-6" /> },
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
      <SliderBanner />
      <RecentPractice />
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose {NamePage}?</h2>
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
