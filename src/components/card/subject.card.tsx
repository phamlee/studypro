import { ArrowRight } from "lucide-react";
import { ISubjectCard } from "../home-page";

export default function SubjectCard(subject: ISubjectCard) {
  return (
    <div
      key={subject.id}
      className={`bg-gradient-to-br ${subject.color} rounded-2xl p-6 text-white cursor-pointer transform transition-all hover:!scale-105 hover:!shadow-xl`}
    >
      <div className="flex items-center justify-between mb-4">
        {subject.icon}
        <span className="text-sm bg-white/20 px-3 py-1 rounded-full font-medium">{subject.examCount} exams</span>
      </div>
      <h3 className="text-xl font-bold mb-2">{subject.title}</h3>
      <p className="text-white/90 mb-4 font-medium">{subject.difficulty}</p>
      <button className="w-full bg-white/20 text-white py-2 rounded-lg hover:bg-white/30 transition-colors font-medium flex items-center justify-center space-x-2">
        <span>Start Practice</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
