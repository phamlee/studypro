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
import { IQuestion } from ".";
import QuizService from "@/services/api/quizExam";
import { IQuizExamRequest } from "@/hooks/useQuiz";
import { useRouter } from "next/navigation";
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
  onStartPractice: (config: IQuestion[], min: number, submissionId: string) => void;
  isSignedIn: boolean;
}

export default function PracticeSelection({ onStartPractice }: PracticeSelectionProps) {
  const router = useRouter();
  const user = useSelector((state: ReduxState) => state.auth.user);
  const [step, setStep] = useState<StepType>("subject");
  const [stepped, setStepped] = useState<number>(0);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [start, setStart] = useState<boolean>(!user);
  const [loading, setLoading] = useState<boolean>(false);

  if (!user) {
    window.location.href = "/signin";
  }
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

  const handleQuickStart = async () => {
    if (loading) return;
    try {
      const { data } = await QuizService.generateExamUser();
      if (!data?.questions?.length) {
        setLoading(false);
        return false;
      }
      onStartPractice(data.questions, data?.min, data.submissionId || "");
      setLoading(false);
      setStart(true);
    } catch (e) {
      console.log("This Subject question not ready, please chose another:", e);
      router.push("/quiz");
    }
  };

  const handleStart = async () => {
    if (!selectedSubject || !selectedLevel || loading) return;
    setLoading(true);
    try {
      const query: IQuizExamRequest = {
        levelId: selectedLevel._id,
        subjectId: selectedSubject._id,
        categoryId: selectedCategory?._id || undefined,
      };
      const { data } = await QuizService.generateExamUser(query);
      if (!data?.questions?.length) {
        setLoading(false);
        return false;
      }
      onStartPractice(data.questions, data?.min, data.submissionId || "");
      setLoading(false);
      setStart(true);
    } catch (e) {
      console.log("This Subject question not ready, please chose another:", e);
      router.push("/quiz");
    }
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
