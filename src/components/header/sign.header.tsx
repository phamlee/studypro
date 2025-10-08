import Link from "next/link";
import { ArrowLeft, Brain } from "lucide-react";
import { NamePage } from "@/constant";

export default function SignHeader({ backLink }: { backLink?: string }) {
  return (
    <div className="text-center">
      <Link href={backLink || "/"} className="inline-flex items-center space-x-2 text-blue-600 hover:text-gray-900 transition-colors mb-6">
        <ArrowLeft className="w-5 h-5" />
        <span>Back{!backLink && " to Home"}</span>
      </Link>

      <div className="flex justify-center mb-6">
        <div className="flex items-center space-x-2">
          <Brain className="w-10 h-10 text-blue-600" />
          <span className="text-3xl font-bold text-gray-900">{NamePage}</span>
        </div>
      </div>

      <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome back!</h2>
      <p className="text-gray-600">Sign in to continue your learning journey</p>
    </div>
  );
}
