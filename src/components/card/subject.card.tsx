import { ArrowRight } from "lucide-react";
import { Subject } from "../group/subject.group";
import Link from "next/link";

export default function SubjectCard(subject: Subject) {
  return (
    <div
      key={subject._id}
      style={{ background: subject.color }}
      className={`bg-gradient-to-br rounded-2xl p-6 text-white cursor-pointer transform transition-all hover:!scale-105 hover:!shadow-xl`}
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-3xl bg-[#cbe2f663] p-1 rounded-xl">{subject.icon}</span>
        <span className="text-sm bg-white/20 px-3 py-1 rounded-full font-medium">{subject.questionCount} exams</span>
      </div>
      <h3 className="text-xl font-bold mb-2">{subject.name}</h3>
      <p className="text-white/90 mb-4 font-medium">{subject.description}</p>
      <Link
        href={`/quiz?subject=` + subject.name}
        className="w-full bg-white/20 text-white py-2 rounded-lg hover:bg-white/30 transition-colors font-medium flex items-center justify-center space-x-2"
      >
        <span>Start Practice</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
