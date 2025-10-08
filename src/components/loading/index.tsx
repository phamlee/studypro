/* eslint-disable @next/next/no-img-element */
import { NamePage } from "@/constant";
import { Brain, BookOpen, Target, Award, Clock, Home } from "lucide-react";
import Link from "next/link";
export function LoadingIcon() {
  return <img src="/images/icons/loadingCircle.gif" alt="Loading" className="inline-block w-16 h-16 mx-auto" />;
}
interface LoadingPageProps {
  message?: string;
  subMessage?: string;
  type?: "default" | "test" | "results" | "auth" | "data";
  showProgress?: boolean;
  progress?: number;
}

const loadingMessages = {
  default: {
    message: `Loading ${NamePage}...`,
    subMessage: "Preparing your learning experience",
  },
  test: {
    message: "Preparing Your Test...",
    subMessage: "Loading questions and setting up your practice session",
  },
  results: {
    message: "Calculating Results...",
    subMessage: "Analyzing your performance and generating insights",
  },
  auth: {
    message: "Signing You In...",
    subMessage: "Verifying your credentials and loading your profile",
  },
  data: {
    message: "Loading Data...",
    subMessage: "Fetching your study progress and statistics",
  },
};

const loadingIcons = {
  default: Brain,
  test: Target,
  results: Award,
  auth: BookOpen,
  data: Clock,
};

export function LoadingPage({ message, subMessage, type = "default", showProgress = false, progress = 0 }: LoadingPageProps) {
  const IconComponent = loadingIcons[type];
  const defaultMessages = loadingMessages[type];

  const displayMessage = message || defaultMessages.message;
  const displaySubMessage = subMessage || defaultMessages.subMessage;
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
      <div className="text-center max-w-md w-full px-4">
        {/* Logo and Brand */}
        <Link href="/" className="flex items-center justify-center space-x-3 mb-8">
          <Brain className="w-12 h-12 text-blue-600" />
          <span className="text-3xl font-bold text-gray-900">{NamePage}</span>
        </Link>

        {/* Main Loading Animation */}
        <div className="mb-8">
          <div className="relative">
            {/* Outer spinning ring */}
            <div className="w-24 h-24 mx-auto mb-6 relative">
              <div className="absolute inset-0 border-4 border-blue-200 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-transparent border-t-blue-600 rounded-full animate-spin"></div>

              {/* Inner icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <IconComponent className="w-8 h-8 text-blue-600" />
                </div>
              </div>
            </div>

            {/* Floating elements animation */}
            <div className="absolute -top-4 -left-4 w-3 h-3 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "0s" }}></div>
            <div className="absolute -top-2 -right-6 w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: "0.5s" }}></div>
            <div className="absolute -bottom-4 -right-2 w-3 h-3 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "1s" }}></div>
            <div className="absolute -bottom-2 -left-6 w-2 h-2 bg-yellow-400 rounded-full animate-bounce" style={{ animationDelay: "1.5s" }}></div>
          </div>
        </div>

        {/* Loading Text */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{displayMessage}</h2>
          <p className="text-gray-600">{displaySubMessage}</p>
        </div>

        {/* Progress Bar (optional) */}
        {showProgress && (
          <div className="mb-8">
            <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
              <div
                className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
              ></div>
            </div>
            <div className="text-sm text-gray-500">{Math.round(progress)}% complete</div>
          </div>
        )}

        {/* Loading Dots Animation */}
        <div className="flex justify-center space-x-2 mb-8">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: "0s" }}></div>
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }}></div>
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: "0.4s" }}></div>
        </div>

        {/* Feature Highlights (rotating) */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="animate-pulse">
              <BookOpen className="w-6 h-6 text-blue-600 mx-auto mb-2" />
              <div className="text-xs text-gray-600">10,000+</div>
              <div className="text-xs text-gray-500">Questions</div>
            </div>
            <div className="animate-pulse" style={{ animationDelay: "0.5s" }}>
              <Target className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <div className="text-xs text-gray-600">50,000+</div>
              <div className="text-xs text-gray-500">Students</div>
            </div>
            <div className="animate-pulse" style={{ animationDelay: "1s" }}>
              <Award className="w-6 h-6 text-purple-600 mx-auto mb-2" />
              <div className="text-xs text-gray-600">95%</div>
              <div className="text-xs text-gray-500">Success Rate</div>
            </div>
          </div>
        </div>

        {/* Subtle tip or motivation */}
        <div className="mt-6 text-sm text-gray-500 italic">Success is the sum of small efforts repeated day in and day out</div>
        <div className="flex justify-center p-5">
          <Link href="/" className="flex items-center space-x-2 text-blue-600  hover:text-red-500 transition-colors">
            <Home className="w-4 h-4" />
            <span>Go To Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
