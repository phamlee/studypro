"use client";
import React, { useState } from "react";
import { BookOpen, Target, Trophy, User, BarChart3, CheckCircle, Play, Settings, Clock, Star, Award, TrendingUp, Lightbulb, Zap } from "lucide-react";
import Link from "next/link";
import HeaderMain from "@/components/menu/client-menu";
import FooterMain from "@/components/footer/footer.main";

const steps = [
  {
    id: "signup",
    title: "Create Your Account",
    description: "Sign up for free to unlock all StudyPro features",
    icon: <User className="w-8 h-8" />,
    color: "bg-blue-500",
    details: [
      "Quick 2-minute registration process",
      "No credit card required - completely free",
      "Secure account with email verification",
      "Access to all subjects and difficulty levels",
    ],
  },
  {
    id: "profile",
    title: "Set Up Your Profile",
    description: "Personalize your learning experience",
    icon: <Settings className="w-8 h-8" />,
    color: "bg-green-500",
    details: ["Choose your preferred subjects", "Set your current skill level", "Configure study reminders", "Select your learning goals"],
  },
  {
    id: "practice",
    title: "Start Practicing",
    description: "Take your first practice test",
    icon: <Target className="w-8 h-8" />,
    color: "bg-purple-500",
    details: [
      "Choose from 12+ subjects",
      "Select difficulty level (Beginner to Expert)",
      "Pick specific categories or mixed topics",
      "Start with 15-20 questions for your first test",
    ],
  },
  {
    id: "review",
    title: "Review Your Results",
    description: "Learn from detailed explanations",
    icon: <BarChart3 className="w-8 h-8" />,
    color: "bg-orange-500",
    details: [
      "See your score and time taken",
      "Review incorrect answers with explanations",
      "Identify weak areas for improvement",
      "Track your progress over time",
    ],
  },
  {
    id: "improve",
    title: "Track Progress",
    description: "Monitor your improvement journey",
    icon: <TrendingUp className="w-8 h-8" />,
    color: "bg-indigo-500",
    details: ["View detailed performance analytics", "See your improvement trends", "Earn achievements and badges", "Set and achieve study goals"],
  },
];

const features = [
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: "10,000+ Questions",
    description: "Comprehensive question bank across all subjects",
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: "Adaptive Learning",
    description: "Questions adapt to your skill level",
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: "Progress Tracking",
    description: "Detailed analytics and performance insights",
  },
  {
    icon: <Trophy className="w-6 h-6" />,
    title: "Achievements",
    description: "Earn badges and unlock new challenges",
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Timed Practice",
    description: "Realistic exam conditions with time limits",
  },
  {
    icon: <Lightbulb className="w-6 h-6" />,
    title: "Smart Explanations",
    description: "Learn from detailed answer explanations",
  },
];

const tips = [
  {
    icon: <Zap className="w-5 h-5 text-yellow-600" />,
    title: "Start Small",
    tip: "Begin with 15-20 questions to get familiar with the platform",
  },
  {
    icon: <Target className="w-5 h-5 text-blue-600" />,
    title: "Focus on Weak Areas",
    tip: "Use the analytics to identify and practice your weak subjects",
  },
  {
    icon: <Clock className="w-5 h-5 text-green-600" />,
    title: "Practice Regularly",
    tip: "Consistent daily practice is more effective than long sessions",
  },
  {
    icon: <Star className="w-5 h-5 text-purple-600" />,
    title: "Review Explanations",
    tip: "Always read explanations, even for questions you got right",
  },
  {
    icon: <Award className="w-5 h-5 text-orange-600" />,
    title: "Set Goals",
    tip: "Set weekly goals and track your progress to stay motivated",
  },
];

export default function GettingStarted() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <HeaderMain />

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Play className="w-10 h-10 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Getting Started with StudyPro</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Welcome to StudyPro! Follow these simple steps to start your learning journey and master your exams with confidence.
          </p>
        </div>

        {/* Steps Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Your Learning Journey</h2>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Step Navigation */}
            <div className="space-y-4">
              {steps.map((step, index) => (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(index)}
                  className={`w-full p-6 rounded-2xl border-2 transition-all text-left ${
                    activeStep === index ? "border-blue-500 bg-blue-50 shadow-lg" : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-md"
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 ${step.color} rounded-xl flex items-center justify-center text-white flex-shrink-0`}>{step.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-sm font-medium text-gray-500">Step {index + 1}</span>
                        {activeStep > index && <CheckCircle className="w-4 h-4 text-green-500" />}
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{step.title}</h3>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Step Details */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className={`w-16 h-16 ${steps[activeStep].color} rounded-xl flex items-center justify-center text-white`}>
                  {steps[activeStep].icon}
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-500 mb-1">Step {activeStep + 1}</div>
                  <h3 className="text-2xl font-bold text-gray-900">{steps[activeStep].title}</h3>
                </div>
              </div>

              <p className="text-gray-600 mb-6">{steps[activeStep].description}</p>

              <div className="space-y-3">
                {steps[activeStep].details.map((detail, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{detail}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex space-x-3">
                {activeStep > 0 && (
                  <button
                    onClick={() => setActiveStep(activeStep - 1)}
                    className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Previous
                  </button>
                )}
                {activeStep < steps.length - 1 ? (
                  <button
                    onClick={() => setActiveStep(activeStep + 1)}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Next Step
                  </button>
                ) : (
                  <Link href={"/"} className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                    Start Learning!
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Features Overview */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Platform Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-4">{feature.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tips Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Pro Tips for Success</h2>
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="grid md:grid-cols-2 gap-6">
              {tips.map((tip, index) => (
                <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-xl">
                  <div className="flex-shrink-0">{tip.icon}</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{tip.title}</h4>
                    <p className="text-gray-600 text-sm">{tip.tip}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-xl mb-8 opacity-90">Join thousands of students who have improved their grades with StudyPro</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={"/"} className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
              Start Practicing Now
            </Link>
            <button className="bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-800 transition-colors border-2 border-blue-500">
              Create Free Account
            </button>
          </div>
        </div>
      </div>
      <FooterMain />
    </div>
  );
}
