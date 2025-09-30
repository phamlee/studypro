"use client";
import React from "react";
import { ChevronRight, Clock, Target } from "lucide-react";
import { Subject } from "./subject.group";
import useLevel from "@/hooks/useLevelPractice";
import { assignGradientColorPairs } from "@/utils/utils";
import { Category } from "./category.group";
export interface Level {
  _id: string;
  name: string;
  description: string;
  difficulty: string;
  min: string;
  amount: number;
  level: number;
  bg?: string;
  text?: string;
  bgOpacity?: string;
}

interface LevelGroupProps {
  selectedLevel: Level | null;
  selectedCategory?: Category | null;
  selectedSubject: Subject;
  onStartPractice?: () => void;
  onclick: (Level: Level) => void;
}
export default function LevelGroup({ onclick, selectedLevel, selectedSubject, selectedCategory, onStartPractice }: LevelGroupProps) {
  const { data, isLoading } = useLevel({});
  const levels = React.useMemo(() => assignGradientColorPairs(data), [data]);
  const handleSelect = (level: Level) => {
    onclick(level);
  };
  if (isLoading) {
    return <div>Loading...</div>;
  }
  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Choose Difficulty Level</h1>
        <p className="text-gray-600">
          Select the appropriate difficulty for{" "}
          <b className="text-xl" style={{ color: selectedSubject.color }}>
            {selectedCategory?.name || "All Categories"} <span className="text-blue-700 text-lg font-medium">in</span> {selectedSubject.name}
          </b>
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 text-black ">
        {levels.map((level) => (
          <button
            key={level._id}
            style={{ backgroundColor: level.bgOpacity }}
            onClick={() => handleSelect(level)}
            className={` p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 text-left ${
              selectedLevel?._id === level._id ? "border-2 border-blue-500" : "border border-gray-200"
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{level.name}</h3>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-sm font-medium`}
                  style={{
                    fontWeight: "bolder",
                    backgroundColor: level.bg,
                    color: level.text,
                  }}
                >
                  {level.difficulty}
                </span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>

            <p className="text-gray-600 mb-4">{level.description}</p>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">{level.min} minute</span>
              </div>
              <div className="flex items-center space-x-2">
                <Target className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">{level.amount} questions</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {selectedLevel && selectedSubject && (
        <div className="mt-8 text-center">
          <button onClick={onStartPractice} className="bg-blue-700 text-white px-6 py-3 rounded-xl hover:bg-blue-500 transition-colors font-medium">
            Start Practice
          </button>
        </div>
      )}
    </div>
  );
}
