"use client";
import React from "react";
import { ChevronRight } from "lucide-react";
import { Subject } from "./subject.group";
import useCategory from "@/hooks/useCategory";
import { randomBgColor } from "@/utils/utils";
export interface Category {
  _id: string;
  name: string;
  description: string;
  topics: string[];
}
interface CategoryGroupProps {
  selectedCategory: Category | null;
  selectedSubject: Subject;
  onclick: (category: Category) => void;
  onStartAll?: () => void;
}
export default function CategoryGroup({ onclick, selectedSubject, selectedCategory, onStartAll }: CategoryGroupProps) {
  const { data: categoriesBySubject, isLoading } = useCategory(selectedSubject?._id);

  if (!selectedSubject?._id) {
    return <div>Please select a subject first.</div>;
  }
  if (isLoading) {
    return <div>Loading...</div>;
  }
  const handleSelect = (category: Category) => {
    onclick(category);
  };
  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Choose Category</h1>
        <p className="text-gray-600">
          Select a specific area within{" "}
          <b className="text-xl" style={{ color: selectedSubject.color }}>
            {selectedSubject.name}
          </b>
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {categoriesBySubject?.map((category) => (
          <button
            key={category._id}
            onClick={() => handleSelect(category)}
            style={{ backgroundColor: randomBgColor(20) }}
            className={`p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 text-left ${
              selectedCategory?._id === category._id ? "border-2 border-blue-500" : "border border-gray-200"
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">{category.name}</h3>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>

            <p className="text-gray-600 mb-4">{category.description}</p>

            <div className="flex flex-wrap gap-2">
              {category.topics.slice(0, 3).map((topic, index) => (
                <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                  {topic}
                </span>
              ))}
              {category.topics.length > 3 && (
                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">+{category.topics.length - 3} more</span>
              )}
            </div>
          </button>
        ))}
      </div>
      <div className="mt-8 text-center">
        <button
          onClick={onStartAll}
          className={`bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-500 transition-colors font-bold ${
            selectedCategory === null && "border-2 border-blue-700"
          }`}
        >
          Practice All Categories
        </button>
      </div>
    </div>
  );
}
