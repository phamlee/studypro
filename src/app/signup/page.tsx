"use client";
import React, { useState } from "react";
import { CheckCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import UserService, { SignupPayload } from "@/services/api/auth.api";
import SignupForm from "@/components/formdata/signup.form";
import SignLayout from "@/components/layout/sign.layout";
import { getAxiosErrorMessage } from "@/services/api";
import ReduxLayout from "@/components/layout/redux.layout";

function Content() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const onSignUp = async (data: SignupPayload) => {
    await UserService.signup(data);
    router.push("/signin");
  };

  const handleSubmit = async () => {
    setIsLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      await onSignUp(formData);
    } catch (error) {
      setError(getAxiosErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SignLayout>
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <SignupForm formData={formData} setFormData={setFormData} isLoading={isLoading} handleSubmit={handleSubmit} error={error} />
        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Already have an account?
            <Link href={"/signin"} className="text-blue-600 hover:text-blue-500 font-semibold">
              Sign in here
            </Link>
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Why join StudyPro?</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <span className="text-gray-700">Access to 500+ practice exams</span>
          </div>
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <span className="text-gray-700">Personalized study recommendations</span>
          </div>
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <span className="text-gray-700">Progress tracking and analytics</span>
          </div>
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <span className="text-gray-700">Free forever - no hidden fees</span>
          </div>
        </div>
      </div>
    </SignLayout>
  );
}
export default function SignUp() {
  return (
    <ReduxLayout>
      <Content />
    </ReduxLayout>
  );
}
