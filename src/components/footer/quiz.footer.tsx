import { ArrowRight, BarChart3, Clock, Flag } from "lucide-react";
import { Answer, IQuestion } from "../practice-page";

interface QuizFooterProps {
  currentQuestion: number;
  questions: IQuestion[];
  answers: Answer[];
  flaggedQuestions: Set<number>;
  skipped: number;
}
export default function QuizFooter({ currentQuestion, questions, answers, flaggedQuestions, skipped }: QuizFooterProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <div className="flex items-center space-x-2 mb-2">
          <BarChart3 className="w-5 h-5 text-blue-600" />
          <span className="text-sm font-medium text-gray-600">Answered</span>
        </div>
        <div className="text-2xl font-bold text-gray-900">{answers.length}</div>
      </div>
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <div className="flex items-center space-x-2 mb-2">
          <Flag className="w-5 h-5 text-yellow-600" />
          <span className="text-sm font-medium text-gray-600">Flagged</span>
        </div>
        <div className="text-2xl font-bold text-yellow-600">{flaggedQuestions.size}</div>
      </div>
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <div className="flex items-center space-x-2 mb-2">
          <ArrowRight className="w-5 h-5 text-orange-600" />
          <span className="text-sm font-medium text-gray-600">Skipped</span>
        </div>
        <div className="text-2xl font-bold text-orange-600">{skipped}</div>
      </div>
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <div className="flex items-center space-x-2 mb-2">
          <Clock className="w-5 h-5 text-purple-600" />
          <span className="text-sm font-medium text-gray-600">Remaining</span>
        </div>
        <div className="text-2xl font-bold text-purple-600">{questions.length - currentQuestion - 1}</div>
      </div>
    </div>
  );
}
