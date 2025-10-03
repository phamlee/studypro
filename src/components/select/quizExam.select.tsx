import { CheckIcon } from "lucide-react";

interface QuizExamSelectProps {
  option: { key: string; value: string };
  index: number;
  selectedAnswer: string[] | null;
  handleAnswerSelect: (key: string) => void;
  multiSelect?: boolean;
  isCompleted?: boolean;
  onsSubmit?: () => void;
}
export default function QuizExamSelect({ option, index, selectedAnswer, handleAnswerSelect, multiSelect, isCompleted }: QuizExamSelectProps) {
  return (
    <button
      key={index}
      disabled={isCompleted}
      onClick={() => handleAnswerSelect(option.key)}
      className={`w-full p-4 text-left rounded-xl border-2 transition-all hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed${
        selectedAnswer?.includes(option.key) ? "border-blue-500 bg-blue-50 shadow-md" : "border-gray-200 bg-gray-50 hover:border-gray-300"
      }`}
    >
      <div className="flex items-center space-x-3">
        <div
          className={`w-6 h-6 ${!multiSelect && "rounded-full"} border-2 flex items-center justify-center ${
            selectedAnswer?.includes(option.key) ? "border-blue-500 bg-blue-500" : "border-gray-300"
          }`}
        >
          {selectedAnswer?.includes(option.key) && (multiSelect ? <CheckIcon /> : <div className="w-2 h-2 bg-white rounded-full"></div>)}
        </div>
        <span className="font-medium text-gray-700">{String.fromCharCode(65 + index)}.</span>
        <span className="text-gray-900 flex-1">{option.value}</span>
      </div>
    </button>
  );
}
