"use client";
import { ReduxState } from "@/store";
import Link from "next/link";
import { useSelector } from "react-redux";
import ReduxLayout from "../layout/redux.layout";
function Content() {
  const user = useSelector((state: ReduxState) => state.auth.user);
  return (
    !user && (
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Ace Your Next Exam?</h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Join thousands of students who have improved their grades with our comprehensive practice platform.
          </p>
          <Link
            href={"/signin"}
            className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Get Started Today - It&apos;s Free!
          </Link>
        </div>
      </section>
    )
  );
}
export default function BannerEndHome() {
  return (
    <ReduxLayout>
      <Content />
    </ReduxLayout>
  );
}
