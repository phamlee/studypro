"use client";
import React from "react";
import { Trophy, CheckCircle } from "lucide-react";
import Link from "next/link";
export default function HandleSignInModal({ setShowAttemptLimitModal }: { setShowAttemptLimitModal: React.Dispatch<React.SetStateAction<boolean>> }) {
  return (
    <div className="fixed inset-0 bg-[#c998844d] bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8 text-center">
        <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Trophy className="w-10 h-10 text-yellow-600" />
        </div>

        <h3 className="text-2xl font-bold text-gray-900 mb-4">You&rsquo;ve Reached Your Practice Limit!</h3>

        <p className="text-gray-600 mb-6">
          You&rsquo;ve completed 3 practice tests as a guest. Sign up for free to get unlimited access to all features!
        </p>

        <div className="bg-blue-50 rounded-lg p-4 mb-6">
          <h4 className="font-semibold text-blue-900 mb-3">Unlock with Free Account:</h4>
          <div className="space-y-2 text-sm text-blue-800">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-blue-600" />
              <span>Unlimited practice tests</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-blue-600" />
              <span>Progress tracking & analytics</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-blue-600" />
              <span>Custom difficulty levels</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-blue-600" />
              <span>Achievement badges</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-blue-600" />
              <span>Subject-specific practice</span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => (window.location.href = "/signup")}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
          >
            Sign Up Free - 2 Minutes
          </button>

          <button
            onClick={() => (window.location.href = "/signin")}
            className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-200 transition-colors font-medium"
          >
            Already Have Account? Sign In
          </button>

          <button onClick={() => (window.location.href = "/")} className="w-full text-gray-500 py-2 hover:text-gray-700 transition-colors text-sm">
            Maybe Later
          </button>
        </div>

        <div className="mt-6 text-xs text-gray-500">✨ 100% Free Forever • No Credit Card Required</div>
      </div>
    </div>
  );
}
