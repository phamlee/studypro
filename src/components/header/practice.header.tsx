import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import TimeCount, { TimerHandle } from "../time/timeCount";
import React from "react";
import { IQuestion } from "../practice-page";

export default function PracticeHeader({
  backLink,
  currentQuestion,
  timerRef,
  handleTimeUp,
  sampleQuestions,
  minute,
}: {
  backLink?: string;
  currentQuestion: number;
  sampleQuestions: IQuestion[];
  timerRef: React.RefObject<TimerHandle | null>;
  minute: number;
  handleTimeUp: () => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <Link href={backLink || "/"} className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
        <ArrowLeft className="w-5 h-5" />
        <span className="font-medium">Back to Home</span>
      </Link>

      <div className="flex items-center space-x-6">
        <TimeCount ref={timerRef} duration={minute * 60} onTimeUp={handleTimeUp} />
        <div className="flex items-center space-x-2 text-gray-600">
          <BookOpen className="w-5 h-5" />
          <span className="font-medium">
            {currentQuestion + 1} of {sampleQuestions.length}
          </span>
        </div>
      </div>
    </div>
  );
}
