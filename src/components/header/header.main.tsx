import { Brain } from "lucide-react";
import HomeMenu from "../menu/home.menu";
function Content() {
  return (
    <nav className="bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Brain className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">SkyMoon</span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">
              Practice
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">
              Subjects
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">
              Progress
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">
              Resources
            </a>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-4">
              <HomeMenu />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
export default function HeaderMain() {
  return <Content />;
}
