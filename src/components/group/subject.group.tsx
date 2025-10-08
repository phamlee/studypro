/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useEffect } from "react";
import { BookOpen, ChevronRight } from "lucide-react";
import useSubject from "@/hooks/useSubject";
import { addOpacity } from "@/utils/utils";
import { useSearchParams } from "next/navigation";
export interface Subject {
  _id: string;
  name: string;
  imageIcon?: string;
  icon?: string;
  color: string;
  description?: string;
  questionCount?: number;
  popularity?: number;
}
interface SubjectGroupProps {
  selectedSubject: Subject | null;
  onclick: (subject: Subject) => void;
  querySubject?: string;
}
export default function SubjectGroup({ onclick, selectedSubject }: SubjectGroupProps) {
  const query = useSearchParams().get("subject");
  const { data: subjects, isLoading } = useSubject({});
  const handleSubjectSelect = (subject: Subject) => {
    onclick(subject);
  };
  const subjectQuery = subjects.filter((sub) => sub.name === query)?.[0];

  useEffect(() => {
    if (subjectQuery && !selectedSubject) onclick(subjectQuery);
  }, [subjectQuery, onclick, selectedSubject]);

  if (isLoading) {
    return <div>Loading...</div>;
  }
  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Choose Your Subject</h1>
        <p className="text-gray-600">Select the subject you want to practice</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects.map((subject) => (
          <button
            key={subject._id}
            onClick={() => handleSubjectSelect(subject)}
            style={{ backgroundColor: addOpacity(subject.color, 10) }}
            className={`p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 text-left ${
              selectedSubject?._id === subject._id ? "border-2 border-blue-500" : "border border-gray-200"
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-4xl" style={{ backgroundColor: subject.color }}>
                {subject.imageIcon ? <img src={subject.imageIcon || "/images/No_Image_Available.jpg"} alt="icon" /> : subject?.icon}
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500">Popularity</div>
                <div className="text-lg font-bold text-gray-900">{subject.popularity}%</div>
              </div>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-2">{subject.name}</h3>
            <p className="text-gray-600 mb-4 h-[49px]">{subject.description}</p>

            <div className="flex items-center justify-between text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <BookOpen className="w-4 h-4" />
                <span>{subject.questionCount?.toLocaleString()} questions</span>
              </div>
              <ChevronRight className="w-4 h-4" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
