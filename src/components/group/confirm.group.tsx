"use client";
import React from "react";
import { BookOpen, Target, Clock, Star } from "lucide-react";
import BackTitle from "../header/back.header";
import { Level } from "./level.group";
import { Category } from "./category.group";
import { Subject } from "./subject.group";
import { AllTypeDefault } from "@/constant";
import Link from "next/link";
import { useSelector } from "react-redux";
import { ReduxState } from "@/store";
import { LoadingIcon } from "../loading";

interface ConfirmGroupProps {
  selectedLevel: Level | null;
  selectedCategory?: Category | null;
  selectedSubject: Subject | null;
  handleStart: () => void;
  handleBack: () => void;
  loading?: boolean;
}
export default function ConfirmGroup({ handleStart, handleBack, ...config }: ConfirmGroupProps) {
  const user = useSelector((state: ReduxState) => state.auth.user);
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <BackTitle onBack={handleBack} back="/quiz" backTitle="Go Back" />

      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Target className="w-10 h-10 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Quick Practice Test</h1>
          <p className="text-xl text-gray-600 mb-8">Start practicing immediately with our general knowledge test</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="text-center p-4 bg-blue-50 rounded-xl">
              <BookOpen className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">{config.selectedLevel?.name || AllTypeDefault.mixed}</div>
              <div className="text-sm text-gray-600">{config.selectedSubject?.name}</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-xl">
              <Clock className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">{config.selectedLevel?.min} min</div>
              <div className="text-sm text-gray-600">Estimated Time</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-xl">
              <Target className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">{config.selectedLevel?.amount}</div>
              <div className="text-sm text-gray-600">Questions</div>
            </div>
          </div>

          <button
            disabled={config.loading}
            onClick={handleStart}
            className="w-full bg-blue-600 text-white py-4 px-6 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
          >
            {config.loading ? <LoadingIcon /> : <Target className="w-6 h-6" />}
            <span>Start Practice Test</span>
          </button>
        </div>

        {!user && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 text-center">
            <div className="flex items-center justify-center space-x-2 mb-3">
              <Star className="w-5 h-5 text-yellow-600" />
              <span className="font-semibold text-yellow-800">Want More Options?</span>
            </div>
            <p className="text-yellow-700 mb-4">Sign up for free to choose specific subjects, difficulty levels, and track your progress!</p>
            <Link href="/signup" className="bg-yellow-600 text-white px-6 py-2 rounded-lg hover:bg-yellow-700 transition-colors font-medium">
              Sign Up Free
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
