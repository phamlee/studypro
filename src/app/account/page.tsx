"use client";
import React, { useState } from "react";
import {
  User,
  Mail,
  Lock,
  Bell,
  BarChart3,
  Trophy,
  Calendar,
  Settings,
  ArrowLeft,
  Edit3,
  Save,
  X,
  CheckCircle,
  Clock,
  Target,
  Award,
  TrendingUp,
  BookOpen,
  Brain,
} from "lucide-react";
import { useSelector } from "react-redux";
import { ReduxState } from "@/store";
import SignHeader from "@/components/header/sign.header";
import HomeLayout from "@/components/layout/home.layout";
import { useRouter } from "next/navigation";

interface AccountProps {
  onBack: () => void;
  user: {
    name: string;
    email: string;
    joinDate: string;
    avatar?: string;
  };
}

interface UserStats {
  totalExams: number;
  averageScore: number;
  studyHours: number;
  streak: number;
  completedSubjects: number;
  achievements: number;
}

const mockStats: UserStats = {
  totalExams: 47,
  averageScore: 87,
  studyHours: 124,
  streak: 12,
  completedSubjects: 8,
  achievements: 15,
};

const recentActivity = [
  { title: "Mathematics - Algebra", score: 92, date: "2 hours ago", subject: "Math" },
  { title: "Biology - Cell Structure", score: 88, date: "1 day ago", subject: "Science" },
  { title: "English - Grammar Basics", score: 95, date: "2 days ago", subject: "English" },
  { title: "History - World War II", score: 83, date: "3 days ago", subject: "History" },
  { title: "Chemistry - Periodic Table", score: 90, date: "4 days ago", subject: "Science" },
];

const achievements = [
  { title: "First Steps", description: "Complete your first practice exam", icon: "🎯", earned: true },
  { title: "Perfect Score", description: "Score 100% on any exam", icon: "💯", earned: true },
  { title: "Study Streak", description: "Study for 7 consecutive days", icon: "🔥", earned: true },
  { title: "Subject Master", description: "Complete 10 exams in one subject", icon: "🏆", earned: true },
  { title: "Speed Demon", description: "Complete an exam in under 5 minutes", icon: "⚡", earned: false },
  { title: "Scholar", description: "Complete 100 practice exams", icon: "📚", earned: false },
];

export default function Account() {
  const user = useSelector((state: ReduxState) => state.auth.user);
  const router = useRouter();
  if (!user) router.push("/");

  const [activeTab, setActiveTab] = useState("profile");
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user);
  const [notifications, setNotifications] = useState({
    emailUpdates: true,
    studyReminders: true,
    achievementAlerts: true,
    weeklyReports: false,
  });

  const handleSaveProfile = () => {
    // Here you would typically save to backend
    setIsEditing(false);
    // Show success message
  };

  const handleNotificationChange = (key: string) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key as keyof typeof prev],
    }));
  };

  const tabs = [
    { id: "profile", label: "Profile", icon: <User className="w-5 h-5" /> },
    { id: "stats", label: "Statistics", icon: <BarChart3 className="w-5 h-5" /> },
    { id: "achievements", label: "Achievements", icon: <Trophy className="w-5 h-5" /> },
    { id: "settings", label: "Settings", icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <HomeLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
                {/* User Info */}
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-white">
                      {user?.image ? (
                        <img className="rounded-[50%]" src={user.image} alt="avatar" referrerPolicy="no-referrer" />
                      ) : (
                        user?.username.charAt(0).toUpperCase()
                      )}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">{user?.username}</h2>
                  {/* <p className="text-gray-600">{user?.email}</p> */}
                  {/* <p className="text-sm text-gray-500 mt-1">Member since {user.joinDate}</p> */}
                </div>

                {/* Navigation Tabs */}
                <nav className="space-y-2">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                        activeTab === tab.id ? "bg-blue-50 text-blue-600 border border-blue-200" : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      {tab.icon}
                      <span className="font-medium">{tab.label}</span>
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {activeTab === "profile" && (
                <div className="space-y-6">
                  {/* Profile Information */}
                  <div className="bg-white rounded-2xl shadow-lg p-8">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-2xl font-bold text-gray-900">Profile Information</h3>
                      {!isEditing ? (
                        <button
                          onClick={() => setIsEditing(true)}
                          className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors"
                        >
                          <Edit3 className="w-5 h-5" />
                          <span>Edit</span>
                        </button>
                      ) : (
                        <div className="flex space-x-2">
                          <button
                            onClick={handleSaveProfile}
                            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                          >
                            <Save className="w-4 h-4" />
                            <span>Save</span>
                          </button>
                          <button
                            onClick={() => {
                              setIsEditing(false);
                              setEditedUser(user);
                            }}
                            className="flex items-center space-x-2 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
                          >
                            <X className="w-4 h-4" />
                            <span>Cancel</span>
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                        {isEditing ? (
                          <input
                            type="text"
                            value={editedUser?.username}
                            // onChange={(e) => setEditedUser({ ...editedUser, username: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          />
                        ) : (
                          <p className="text-gray-900 bg-gray-50 px-4 py-3 rounded-lg">{user?.username}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                        {isEditing ? (
                          <input
                            type="email"
                            value={editedUser?.email}
                            // onChange={(e) => setEditedUser({ ...editedUser, email: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          />
                        ) : (
                          <p className="text-gray-900 bg-gray-50 px-4 py-3 rounded-lg">{user?.email}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Recent Activity */}
                  <div className="bg-white rounded-2xl shadow-lg p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">Recent Activity</h3>
                    <div className="space-y-4">
                      {recentActivity.map((activity, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900">{activity.title}</h4>
                            <p className="text-sm text-gray-500">
                              {activity.date} • {activity.subject}
                            </p>
                          </div>
                          <div className="flex items-center space-x-3">
                            <span className="text-2xl font-bold text-green-600">{activity.score}%</span>
                            <CheckCircle className="w-5 h-5 text-green-500" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "stats" && (
                <div className="space-y-6">
                  {/* Stats Overview */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <BookOpen className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="text-3xl font-bold text-gray-900 mb-1">{mockStats.totalExams}</div>
                      <div className="text-gray-600">Total Exams</div>
                    </div>

                    <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Target className="w-6 h-6 text-green-600" />
                      </div>
                      <div className="text-3xl font-bold text-gray-900 mb-1">{mockStats.averageScore}%</div>
                      <div className="text-gray-600">Average Score</div>
                    </div>

                    <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
                      <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Clock className="w-6 h-6 text-purple-600" />
                      </div>
                      <div className="text-3xl font-bold text-gray-900 mb-1">{mockStats.studyHours}</div>
                      <div className="text-gray-600">Study Hours</div>
                    </div>

                    <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
                      <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <TrendingUp className="w-6 h-6 text-orange-600" />
                      </div>
                      <div className="text-3xl font-bold text-gray-900 mb-1">{mockStats.streak}</div>
                      <div className="text-gray-600">Day Streak</div>
                    </div>

                    <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
                      <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <BookOpen className="w-6 h-6 text-indigo-600" />
                      </div>
                      <div className="text-3xl font-bold text-gray-900 mb-1">{mockStats.completedSubjects}</div>
                      <div className="text-gray-600">Subjects</div>
                    </div>

                    <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
                      <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Award className="w-6 h-6 text-yellow-600" />
                      </div>
                      <div className="text-3xl font-bold text-gray-900 mb-1">{mockStats.achievements}</div>
                      <div className="text-gray-600">Achievements</div>
                    </div>
                  </div>

                  {/* Performance Chart Placeholder */}
                  <div className="bg-white rounded-2xl shadow-lg p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">Performance Over Time</h3>
                    <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-500">Performance chart would be displayed here</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "achievements" && (
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Achievements</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {achievements.map((achievement, index) => (
                      <div
                        key={index}
                        className={`p-6 rounded-xl border-2 ${achievement.earned ? "border-green-200 bg-green-50" : "border-gray-200 bg-gray-50"}`}
                      >
                        <div className="flex items-start space-x-4">
                          <div className="text-3xl">{achievement.icon}</div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <h4 className="font-semibold text-gray-900">{achievement.title}</h4>
                              {achievement.earned && <CheckCircle className="w-5 h-5 text-green-500" />}
                            </div>
                            <p className="text-gray-600">{achievement.description}</p>
                            {achievement.earned && (
                              <span className="inline-block mt-2 px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">Earned</span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "settings" && (
                <div className="space-y-6">
                  {/* Notification Settings */}
                  <div className="bg-white rounded-2xl shadow-lg p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">Notification Settings</h3>
                    <div className="space-y-4">
                      {Object.entries(notifications).map(([key, value]) => (
                        <div key={key} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <h4 className="font-semibold text-gray-900 capitalize">{key.replace(/([A-Z])/g, " $1").trim()}</h4>
                            <p className="text-sm text-gray-600">
                              {key === "emailUpdates" && "Receive email updates about new features and content"}
                              {key === "studyReminders" && "Get reminded to study at your preferred times"}
                              {key === "achievementAlerts" && "Be notified when you earn new achievements"}
                              {key === "weeklyReports" && "Receive weekly progress reports via email"}
                            </p>
                          </div>
                          <button
                            onClick={() => handleNotificationChange(key)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                              value ? "bg-blue-600" : "bg-gray-300"
                            }`}
                          >
                            <span
                              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                value ? "translate-x-6" : "translate-x-1"
                              }`}
                            />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Account Actions */}
                  <div className="bg-white rounded-2xl shadow-lg p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">Account Actions</h3>
                    <div className="space-y-4">
                      <button className="w-full text-left p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                        <div className="flex items-center space-x-3">
                          <Lock className="w-5 h-5 text-blue-600" />
                          <div>
                            <h4 className="font-semibold text-gray-900">Change Password</h4>
                            <p className="text-sm text-gray-600">Update your account password</p>
                          </div>
                        </div>
                      </button>

                      <button className="w-full text-left p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <div className="flex items-center space-x-3">
                          <Mail className="w-5 h-5 text-gray-600" />
                          <div>
                            <h4 className="font-semibold text-gray-900">Export Data</h4>
                            <p className="text-sm text-gray-600">Download your study data and progress</p>
                          </div>
                        </div>
                      </button>

                      <button className="w-full text-left p-4 bg-red-50 rounded-lg hover:bg-red-100 transition-colors">
                        <div className="flex items-center space-x-3">
                          <X className="w-5 h-5 text-red-600" />
                          <div>
                            <h4 className="font-semibold text-red-900">Delete Account</h4>
                            <p className="text-sm text-red-600">Permanently delete your account and data</p>
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </HomeLayout>
  );
}
