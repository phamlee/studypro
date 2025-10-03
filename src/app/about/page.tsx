"use client";
import React from "react";
import {
  Brain,
  Target,
  Users,
  Award,
  Heart,
  Shield,
  Zap,
  BookOpen,
  TrendingUp,
  Globe,
  Clock,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Github,
} from "lucide-react";
import Link from "next/link";
import HeaderMain from "@/components/menu/client-menu";
import FooterMain from "@/components/footer/footer.main";

const stats = [
  { icon: <Users className="w-8 h-8" />, value: "50,000+", label: "Active Students" },
  { icon: <BookOpen className="w-8 h-8" />, value: "10,000+", label: "Practice Questions" },
  { icon: <Award className="w-8 h-8" />, value: "95%", label: "Success Rate" },
  { icon: <Globe className="w-8 h-8" />, value: "12+", label: "Subjects Covered" },
];

const values = [
  {
    icon: <Target className="w-8 h-8" />,
    title: "Excellence",
    description: "We strive for the highest quality in education and user experience.",
    color: "bg-blue-500",
  },
  {
    icon: <Heart className="w-8 h-8" />,
    title: "Accessibility",
    description: "Quality education should be accessible to everyone, everywhere.",
    color: "bg-red-500",
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Trust",
    description: "We protect your data and provide reliable, accurate content.",
    color: "bg-green-500",
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Innovation",
    description: "We continuously improve our platform with cutting-edge technology.",
    color: "bg-purple-500",
  },
];

const features = [
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: "Comprehensive Content",
    description: "Over 10,000 carefully crafted questions across 12+ subjects, from basic to advanced levels.",
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Smart Analytics",
    description: "Advanced progress tracking and performance analytics to identify strengths and weaknesses.",
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: "Adaptive Learning",
    description: "Personalized question difficulty based on your performance and learning progress.",
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Realistic Practice",
    description: "Timed tests that simulate real exam conditions to build confidence and time management.",
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: "Achievement System",
    description: "Gamified learning with badges, streaks, and achievements to keep you motivated.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Community Driven",
    description: "Questions contributed by educators and experts, reviewed for quality and accuracy.",
  },
];

const team = [
  {
    name: "Dr. Sarah Johnson",
    role: "Founder & CEO",
    bio: "Former Stanford professor with 15+ years in educational technology.",
    image: "👩‍🏫",
  },
  {
    name: "Michael Chen",
    role: "CTO",
    bio: "Ex-Google engineer passionate about making learning accessible.",
    image: "👨‍💻",
  },
  {
    name: "Dr. Emily Rodriguez",
    role: "Head of Content",
    bio: "Educational psychologist specializing in adaptive learning systems.",
    image: "👩‍🔬",
  },
  {
    name: "David Kim",
    role: "Lead Designer",
    bio: "UX designer focused on creating intuitive learning experiences.",
    image: "👨‍🎨",
  },
];

const timeline = [
  {
    year: "2020",
    title: "StudyPro Founded",
    description: "Started with a vision to make quality exam preparation accessible to all students.",
  },
  {
    year: "2021",
    title: "First 1,000 Users",
    description: "Reached our first milestone with students from 25+ countries using the platform.",
  },
  {
    year: "2022",
    title: "AI Integration",
    description: "Launched adaptive learning algorithms and personalized study recommendations.",
  },
  {
    year: "2023",
    title: "10,000+ Questions",
    description: "Expanded our question bank to over 10,000 high-quality practice questions.",
  },
  {
    year: "2024",
    title: "50,000+ Students",
    description: "Celebrating 50,000+ active students and a 95% success rate in exam improvement.",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <HeaderMain />

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Brain className="w-10 h-10 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About StudyPro</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Empowering students worldwide with intelligent exam preparation tools and personalized learning experiences.
          </p>
        </div>

        {/* Mission Section */}
        <div className="mb-16">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white text-center">
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-xl leading-relaxed max-w-4xl mx-auto">
              To democratize access to high-quality exam preparation by providing intelligent, adaptive learning tools that help students achieve
              their academic goals and build confidence in their abilities.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">StudyPro by the Numbers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-4">{stat.icon}</div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg text-center hover:shadow-xl transition-shadow">
                <div className={`w-16 h-16 ${value.color} rounded-full flex items-center justify-center text-white mx-auto mb-4`}>{value.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">What Makes Us Different</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-4">{feature.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Journey</h2>
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div key={index} className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                      {item.year.slice(-2)}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                      <span className="text-sm text-gray-500">{item.year}</span>
                    </div>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Meet Our Team</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg text-center">
                <div className="text-6xl mb-4">{member.image}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">{member.name}</h3>
                <div className="text-blue-600 font-medium mb-3">{member.role}</div>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Get in Touch</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">support@studypro.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">San Francisco, CA</span>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="font-semibold text-gray-900 mb-4">Follow Us</h4>
                <div className="flex space-x-4">
                  <button className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 hover:bg-blue-200 transition-colors">
                    <Twitter className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 hover:bg-blue-200 transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 hover:bg-blue-200 transition-colors">
                    <Github className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Send us a Message</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-white rounded-2xl shadow-lg p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Start Learning?</h2>
          <p className="text-xl text-gray-600 mb-8">Join thousands of students who have improved their exam scores with StudyPro</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={"/quiz"} className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-colors">
              Start Free Practice
            </Link>
            <button className="bg-gray-100 text-gray-700 px-8 py-4 rounded-xl font-semibold hover:bg-gray-200 transition-colors">Learn More</button>
          </div>
        </div>
      </div>
      <FooterMain />
    </div>
  );
}
