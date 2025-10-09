"use client";
import React, { useEffect, useRef, useState } from "react";

import { useRouter, useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";
import { ReduxState } from "@/store";
import PracticeSelection from "@/components/practice-page/practice-selection";
import PracticeTest, { IQuestion } from "@/components/practice-page";
import QuizService from "@/services/api/quizExam";
import { LoadingPage } from "@/components/loading";
import HandleSignInModal from "@/components/modal/handleLimit";
import { AxiosError } from "axios";
import HeaderMain from "@/components/menu/client-menu";
import { Subject } from "@/components/group/subject.group";

export default function Practice() {
  const user = useSelector((state: ReduxState) => state.auth.user);
  const template = useSelector((state: ReduxState) => state.template.data) as { subjects: Subject[] };
  const router = useRouter();
  const [start, setStart] = useState<boolean>(false);
  const [questions, setQuestions] = useState<IQuestion[] | null>(null);
  const [min, setMin] = useState<number>(0);
  const [submissionId, setSubmissionId] = useState<string | undefined>(undefined);
  const fetchedRef = useRef(false);
  const [showLimitModal, setShowLimitModal] = useState(false);
  const query = useSearchParams().get("subject");
  const subjectQuery = template.subjects.filter((sub) => sub.name === query)?.[0]?._id;

  useEffect(() => {
    if (!user && !fetchedRef.current) {
      fetchedRef.current = true; // mark đã fetch
      const fetchQuestions = async () => {
        try {
          const res = await QuizService.generateExamGuest(subjectQuery);
          if (res.data?.questions?.length) {
            setQuestions(res.data.questions);
            setMin(res.data.min);
          }
          setStart(true);
        } catch (err) {
          const error = err as AxiosError;
          if (error.status === 403) {
            setShowLimitModal(true);
          }
        }
      };
      fetchQuestions();
    }
  }, [user, subjectQuery]);

  function onBack() {
    router.push("/");
  }

  const handleStartPractice = (questions: IQuestion[], min: number, submissionId: string) => {
    // Store practice configuration and start test
    setStart(true);
    setQuestions(questions);
    setMin(min);
    setSubmissionId(submissionId);
  };
  if (!start && !!user) {
    return <PracticeSelection isSignedIn={!!user} onBack={onBack} onStartPractice={handleStartPractice} />;
  }

  if (questions?.length) return <PracticeTest questions={questions} min={min} examId={submissionId} />;
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <HeaderMain />
      <LoadingPage />
      {showLimitModal && <HandleSignInModal setShowAttemptLimitModal={setShowLimitModal} />}
    </div>
  );
}
