import React, { useState } from "react";
import { ArrowLeft, BookOpen, Target, Clock, Star, ChevronRight, Brain, Calculator, Microscope, Globe, Code } from "lucide-react";

interface Subject {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
  description: string;
  questionCount: number;
  popularity: number;
}

interface Level {
  id: string;
  name: string;
  description: string;
  difficulty: string;
  estimatedTime: string;
  questionCount: number;
}

interface Category {
  id: string;
  name: string;
  description: string;
  topics: string[];
}

const subjects: Subject[] = [
  {
    id: "mathematics",
    name: "Mathematics",
    icon: <Calculator className="w-6 h-6" />,
    color: "bg-blue-500",
    description: "Algebra, Geometry, Calculus, Statistics",
    questionCount: 2500,
    popularity: 95,
  },
  {
    id: "science",
    name: "Science",
    icon: <Microscope className="w-6 h-6" />,
    color: "bg-green-500",
    description: "Physics, Chemistry, Biology, Earth Science",
    questionCount: 2200,
    popularity: 88,
  },
  {
    id: "english",
    name: "English",
    icon: <BookOpen className="w-6 h-6" />,
    color: "bg-purple-500",
    description: "Grammar, Literature, Writing, Reading",
    questionCount: 1800,
    popularity: 92,
  },
  {
    id: "history",
    name: "History",
    icon: <Globe className="w-6 h-6" />,
    color: "bg-orange-500",
    description: "World History, American History, Ancient Civilizations",
    questionCount: 1500,
    popularity: 75,
  },
  {
    id: "geography",
    name: "Geography",
    icon: <Globe className="w-6 h-6" />,
    color: "bg-teal-500",
    description: "Physical Geography, Human Geography, Maps",
    questionCount: 1200,
    popularity: 68,
  },
  {
    id: "computer-science",
    name: "Computer Science",
    icon: <Code className="w-6 h-6" />,
    color: "bg-indigo-500",
    description: "Programming, Algorithms, Data Structures",
    questionCount: 1600,
    popularity: 82,
  },
];

const levels: Level[] = [
  {
    id: "beginner",
    name: "Beginner",
    description: "Perfect for getting started and building confidence",
    difficulty: "Easy",
    estimatedTime: "15-20 min",
    questionCount: 15,
  },
  {
    id: "intermediate",
    name: "Intermediate",
    description: "Challenge yourself with moderate difficulty questions",
    difficulty: "Medium",
    estimatedTime: "25-30 min",
    questionCount: 20,
  },
  {
    id: "advanced",
    name: "Advanced",
    description: "Test your mastery with complex problems",
    difficulty: "Hard",
    estimatedTime: "35-45 min",
    questionCount: 25,
  },
  {
    id: "expert",
    name: "Expert",
    description: "Ultimate challenge for subject experts",
    difficulty: "Very Hard",
    estimatedTime: "45-60 min",
    questionCount: 30,
  },
];

const categoriesBySubject: Record<string, Category[]> = {
  mathematics: [
    {
      id: "algebra",
      name: "Algebra",
      description: "Linear equations, quadratic functions, polynomials",
      topics: ["Linear Equations", "Quadratic Functions", "Polynomials", "Systems of Equations"],
    },
    {
      id: "geometry",
      name: "Geometry",
      description: "Shapes, angles, area, volume, proofs",
      topics: ["Triangles", "Circles", "Area & Perimeter", "Volume", "Geometric Proofs"],
    },
    {
      id: "calculus",
      name: "Calculus",
      description: "Derivatives, integrals, limits",
      topics: ["Limits", "Derivatives", "Integrals", "Applications"],
    },
    {
      id: "statistics",
      name: "Statistics",
      description: "Probability, data analysis, distributions",
      topics: ["Probability", "Data Analysis", "Normal Distribution", "Hypothesis Testing"],
    },
  ],
  science: [
    {
      id: "physics",
      name: "Physics",
      description: "Motion, energy, waves, electricity",
      topics: ["Mechanics", "Thermodynamics", "Waves", "Electricity & Magnetism"],
    },
    {
      id: "chemistry",
      name: "Chemistry",
      description: "Atoms, molecules, reactions, periodic table",
      topics: ["Atomic Structure", "Chemical Bonds", "Reactions", "Periodic Table"],
    },
    {
      id: "biology",
      name: "Biology",
      description: "Cells, genetics, evolution, ecology",
      topics: ["Cell Biology", "Genetics", "Evolution", "Ecology"],
    },
  ],
  english: [
    {
      id: "grammar",
      name: "Grammar",
      description: "Parts of speech, sentence structure, punctuation",
      topics: ["Parts of Speech", "Sentence Structure", "Punctuation", "Verb Tenses"],
    },
    {
      id: "literature",
      name: "Literature",
      description: "Poetry, novels, literary analysis",
      topics: ["Poetry Analysis", "Novel Study", "Literary Devices", "Character Analysis"],
    },
    {
      id: "writing",
      name: "Writing",
      description: "Essays, creative writing, research papers",
      topics: ["Essay Writing", "Creative Writing", "Research Skills", "Citation"],
    },
  ],
  history: [
    {
      id: "world-history",
      name: "World History",
      description: "Global events, civilizations, wars",
      topics: ["Ancient Civilizations", "World Wars", "Renaissance", "Modern Era"],
    },
    {
      id: "american-history",
      name: "American History",
      description: "US founding, civil war, modern America",
      topics: ["Colonial Period", "Civil War", "Industrial Revolution", "20th Century"],
    },
  ],
  geography: [
    {
      id: "physical-geography",
      name: "Physical Geography",
      description: "Landforms, climate, natural processes",
      topics: ["Landforms", "Climate", "Weather Patterns", "Natural Disasters"],
    },
    {
      id: "human-geography",
      name: "Human Geography",
      description: "Population, culture, economics",
      topics: ["Population", "Culture", "Economics", "Urbanization"],
    },
  ],
  "computer-science": [
    {
      id: "programming",
      name: "Programming",
      description: "Coding concepts, algorithms, debugging",
      topics: ["Variables & Data Types", "Control Structures", "Functions", "Object-Oriented Programming"],
    },
    {
      id: "algorithms",
      name: "Algorithms",
      description: "Sorting, searching, complexity analysis",
      topics: ["Sorting Algorithms", "Search Algorithms", "Big O Notation", "Data Structures"],
    },
  ],
};

interface PracticeSelectionProps {
  onBack: () => void;
  onStartPractice: (config: { subject: string; level: string; category: string; isCustom: boolean }) => void;
  isSignedIn: boolean;
}

export default function PracticeSelection({ onBack, onStartPractice, isSignedIn }: PracticeSelectionProps) {
  const [step, setStep] = useState<"subject" | "level" | "category">("subject");
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  const handleSubjectSelect = (subject: Subject) => {
    setSelectedSubject(subject);
    setStep("level");
  };

  const handleLevelSelect = (level: Level) => {
    setSelectedLevel(level);
    setStep("category");
  };

  const handleCategorySelect = (category: Category) => {
    setSelectedCategory(category);

    if (selectedSubject && selectedLevel) {
      onStartPractice({
        subject: selectedSubject.id,
        level: selectedLevel.id,
        category: category.id,
        isCustom: true,
      });
    }
  };

  const handleQuickStart = () => {
    onStartPractice({
      subject: "general",
      level: "mixed",
      category: "general",
      isCustom: false,
    });
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-100 text-green-800";
      case "Medium":
        return "bg-yellow-100 text-yellow-800";
      case "Hard":
        return "bg-red-100 text-red-800";
      case "Very Hard":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const renderBreadcrumb = () => (
    <div className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
      <button
        onClick={() => setStep("subject")}
        className={`hover:text-gray-900 transition-colors ${step === "subject" ? "text-blue-600 font-medium" : ""}`}
      >
        Subject
      </button>
      {selectedSubject && (
        <>
          <ChevronRight className="w-4 h-4" />
          <button
            onClick={() => setStep("level")}
            className={`hover:text-gray-900 transition-colors ${step === "level" ? "text-blue-600 font-medium" : ""}`}
          >
            Level
          </button>
        </>
      )}
      {selectedLevel && (
        <>
          <ChevronRight className="w-4 h-4" />
          <span className={`${step === "category" ? "text-blue-600 font-medium" : ""}`}>Category</span>
        </>
      )}
    </div>
  );

  // If user is not signed in, show quick start option
  if (!isSignedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b border-gray-100">
          <div className="max-w-6xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <button onClick={onBack} className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
                <ArrowLeft className="w-5 h-5" />
                <span className="font-medium">Back to Home</span>
              </button>

              <div className="flex items-center space-x-2">
                <Brain className="w-8 h-8 text-blue-600" />
                <span className="text-2xl font-bold text-gray-900">StudyPro</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Target className="w-10 h-10 text-blue-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Quick Practice Test</h1>
            <p className="text-xl text-gray-600 mb-8">Start practicing immediately with our general knowledge test</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-4 bg-blue-50 rounded-xl">
                <BookOpen className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">Mixed</div>
                <div className="text-sm text-gray-600">All Subjects</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-xl">
                <Clock className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">20 min</div>
                <div className="text-sm text-gray-600">Estimated Time</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-xl">
                <Target className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">15</div>
                <div className="text-sm text-gray-600">Questions</div>
              </div>
            </div>

            <button
              onClick={handleQuickStart}
              className="w-full bg-blue-600 text-white py-4 px-6 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
            >
              <Target className="w-6 h-6" />
              <span>Start Practice Test</span>
            </button>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 text-center">
            <div className="flex items-center justify-center space-x-2 mb-3">
              <Star className="w-5 h-5 text-yellow-600" />
              <span className="font-semibold text-yellow-800">Want More Options?</span>
            </div>
            <p className="text-yellow-700 mb-4">Sign up for free to choose specific subjects, difficulty levels, and track your progress!</p>
            <button
              onClick={() => (window.location.href = "#signup")}
              className="bg-yellow-600 text-white px-6 py-2 rounded-lg hover:bg-yellow-700 transition-colors font-medium"
            >
              Sign Up Free
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button onClick={onBack} className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back to Home</span>
            </button>

            <div className="flex items-center space-x-2">
              <Brain className="w-8 h-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">StudyPro</span>
            </div>

            <button
              onClick={handleQuickStart}
              className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors font-medium"
            >
              Quick Start
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {renderBreadcrumb()}

        {step === "subject" && (
          <div>
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Choose Your Subject</h1>
              <p className="text-gray-600">Select the subject you want to practice</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {subjects.map((subject) => (
                <button
                  key={subject.id}
                  onClick={() => handleSubjectSelect(subject)}
                  className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 text-left"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 ${subject.color} rounded-xl flex items-center justify-center text-white`}>{subject.icon}</div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500">Popularity</div>
                      <div className="text-lg font-bold text-gray-900">{subject.popularity}%</div>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2">{subject.name}</h3>
                  <p className="text-gray-600 mb-4">{subject.description}</p>

                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <BookOpen className="w-4 h-4" />
                      <span>{subject.questionCount.toLocaleString()} questions</span>
                    </div>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === "level" && selectedSubject && (
          <div>
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Choose Difficulty Level</h1>
              <p className="text-gray-600">Select the appropriate difficulty for {selectedSubject.name}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {levels.map((level) => (
                <button
                  key={level.id}
                  onClick={() => handleLevelSelect(level)}
                  className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 text-left"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{level.name}</h3>
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(level.difficulty)}`}>
                        {level.difficulty}
                      </span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>

                  <p className="text-gray-600 mb-4">{level.description}</p>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">{level.estimatedTime}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Target className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">{level.questionCount} questions</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === "category" && selectedSubject && selectedLevel && (
          <div>
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Choose Category</h1>
              <p className="text-gray-600">
                Select a specific area within {selectedSubject.name} • {selectedLevel.name} Level
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {categoriesBySubject[selectedSubject.id]?.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategorySelect(category)}
                  className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 text-left"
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
                onClick={() => {
                  if (selectedSubject && selectedLevel) {
                    onStartPractice({
                      subject: selectedSubject.id,
                      level: selectedLevel.id,
                      category: "mixed",
                      isCustom: true,
                    });
                  }
                }}
                className="bg-gray-600 text-white px-6 py-3 rounded-xl hover:bg-gray-700 transition-colors font-medium"
              >
                Practice All Categories
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
