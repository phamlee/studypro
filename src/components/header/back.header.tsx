"use client";
import React from "react";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
export default function BackTitle({ back, backTitle, onBack }: { back: string; title?: string; backTitle?: string; onBack?: () => void }) {
  return (
    <div className="bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {onBack ? (
            <button onClick={onBack} className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">{backTitle}</span>
            </button>
          ) : (
            <Link href={back} className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">{backTitle}</span>
            </Link>
          )}

          {/* <div className="flex items-center space-x-2">
              <Brain className="w-8 h-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">StudyPro</span>
            </div> */}
        </div>
      </div>
    </div>
  );
}
