import React, { useState } from "react";
import { ChevronRight } from "lucide-react";
import SubjectGroup, { Subject } from "../group/subject.group";
import LevelGroup, { Level } from "../group/level.group";
import CategoryGroup, { Category } from "../group/category.group";
import { useSelector } from "react-redux";
import { ReduxState } from "@/store";
import ConfirmGroup from "../group/confirm.group";
import { AllTypeDefault } from "@/constant";
import { HeaderMainClient } from "../header/header.client";
type StepType = "subject" | "level" | "category";
enum stepType {
  Subject = "subject",
  Level = "level",
  Category = "category",
}

export interface PracticeConfig {
  subject: Subject | AllTypeDefault.general;
  level: Level | AllTypeDefault.mixed;
  category: Category | AllTypeDefault.general;
  isCustom: boolean;
}
interface PracticeSelectionProps {
  onBack: () => void;
  onStartPractice: (config: PracticeConfig) => void;
  isSignedIn: boolean;
}

export default function PracticeSelection({ onStartPractice }: PracticeSelectionProps) {
  const user = useSelector((state: ReduxState) => state.auth.user);
  const [step, setStep] = useState<StepType>("subject");
  const [stepped, setStepped] = useState<number>(0);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [start, setStart] = useState<boolean>(!user);

  const handleSubjectSelect = (subject: Subject) => {
    setSelectedSubject(subject);
    setSelectedLevel(null);
    setSelectedCategory(null);
    setStep(stepType.Category);
    setStepped(1);
  };

  const handleLevelSelect = (level: Level) => {
    setSelectedLevel(level);
    setStepped(3);
  };

  const handleCategorySelect = (category: Category) => {
    setSelectedLevel(null);
    setSelectedCategory(category);
    setStep(stepType.Level);
    setStepped(2);
  };

  const handleQuickStart = () => {
    onStartPractice({
      subject: AllTypeDefault.general,
      level: AllTypeDefault.mixed,
      category: AllTypeDefault.general,
      isCustom: false,
    });

    setStart(true);
  };

  const handleStart = () => {
    if (!selectedSubject || !selectedLevel) return;
    onStartPractice({
      subject: selectedSubject,
      level: selectedLevel,
      category: selectedCategory || AllTypeDefault.general,
      isCustom: false,
    });
  };

  const renderBreadcrumb = () => (
    <div className="flex items-center space-x-2 text-gray-600 ">
      <button
        onClick={() => setStep("subject")}
        className={`hover:text-gray-900 transition-colors font-bold ${step === "subject" ? "text-blue-600 italic" : ""}`}
      >
        Subject
      </button>
      {stepped >= 1 && (
        <>
          <ChevronRight className="w-4 h-4" />

          <span className={`font-bold ${step === "category" ? "text-blue-600 italic" : ""}`} onClick={() => setStep("category")}>
            Category
          </span>
        </>
      )}
      {stepped >= 2 && (
        <>
          <ChevronRight className="w-4 h-4" />
          <button
            onClick={() => setStep("level")}
            className={`hover:text-gray-900 transition-colors font-bold ${step === "level" ? "text-blue-600 italic" : ""}`}
          >
            Level
          </button>
        </>
      )}
    </div>
  );

  // If user is not signed in, show quick start option
  if (start) {
    return (
      <ConfirmGroup
        handleStart={handleStart}
        handleBack={() => setStart(false)}
        selectedLevel={selectedLevel}
        selectedCategory={selectedCategory}
        selectedSubject={selectedSubject}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <HeaderMainClient />
      <div className="bg-white shadow-sm border-b border-gray-100 mt-2">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">{renderBreadcrumb()}</div>

            <button
              onClick={handleQuickStart}
              className="bg-orange-700 text-white px-4 py-2 rounded-lg hover:bg-orange-500 transition-colors font-medium"
            >
              Quick Start
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {step === "subject" && (
          <SubjectGroup
            onclick={(subject) => {
              handleSubjectSelect(subject);
            }}
            selectedSubject={selectedSubject}
          />
        )}

        {step === "level" && selectedSubject && (
          <LevelGroup
            onclick={handleLevelSelect}
            selectedLevel={selectedLevel}
            selectedSubject={selectedSubject}
            onStartPractice={() => setStart(true)}
            selectedCategory={selectedCategory}
          />
        )}

        {step === "category" && selectedSubject && (
          <CategoryGroup
            onclick={handleCategorySelect}
            selectedCategory={selectedCategory}
            selectedSubject={selectedSubject}
            onStartAll={() => {
              setStep("level");
              setSelectedCategory(null);
              setStepped(2);
            }}
          />
        )}
      </div>
    </div>
  );
}
