"use client";
import React, { useState } from "react";
import { BookOpen, XCircle, BarChart3 } from "lucide-react";
import HeaderMain from "@/components/menu/client-menu";
import SummaryOverview from "@/components/summary/overview";
import SummaryHistories from "@/components/summary/histories";
import { useSelector } from "react-redux";
import { ReduxState } from "@/store";
import IncorrectSubmission from "@/components/summary/incorrect";

export default function PracticeSummary() {
  const user = useSelector((state: ReduxState) => state.auth.user);
  if (!user) window.location.href = "/signin";
  const [activeTab, setActiveTab] = useState("overview");

  enum TabsKey {
    OVERVIEW = "overview",
    SESSIONS = "sessions",
    INCORRECT = "incorrect",
  }
  const tabs = [
    { id: TabsKey.OVERVIEW, label: "Overview", icon: <BarChart3 className="w-5 h-5" /> },
    { id: TabsKey.SESSIONS, label: "Practice History", icon: <BookOpen className="w-5 h-5" /> },
    { id: TabsKey.INCORRECT, label: "Incorrect Questions", icon: <XCircle className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <HeaderMain />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Page Title */}
        <div className="flex items-center justify-between">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Practice Summary</h1>
            <p className="text-gray-600">Comprehensive analysis of your study progress and performance</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-2xl shadow-lg mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id ? "border-blue-500 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-8">
            {activeTab === TabsKey.OVERVIEW && <SummaryOverview />}
            {activeTab === TabsKey.SESSIONS && <SummaryHistories />}

            {activeTab === TabsKey.INCORRECT && <IncorrectSubmission />}
          </div>
        </div>
      </div>
    </div>
  );
}
