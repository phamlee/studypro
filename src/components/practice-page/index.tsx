/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import React, { useState, useRef, useCallback } from "react";
import { TimerHandle } from "../time/timeCount";
// import CompletedPractice from "./completed-practice";
import PracticeHeader from "../header/practice.header";
import { Difficulty, IOptionsQuestion, IQuizResult, ISubmission } from "@/constant";
import { LoadingPage } from "../loading";
import QuizFooter from "../footer/quiz.footer";
import QuizProgress from "../progressBar/quiz.progress";
import ExamGroup from "../group/exam.group";
import QuizService, { IAnswerExam } from "@/services/api/quizExam";
import { useSelector } from "react-redux";
import { ReduxState } from "@/store";
import CompletedPractice from "./completed-practice";
import { addLocalSubmission } from "@/utils/utils";

export interface IQuestion {
  _id: string;
  no: number;
  question: string;
  options: IOptionsQuestion[];
  multiChoice: boolean;
  level?: Difficulty;
  category?: string;
  point?: number;
  answer?: IOptionsQuestion[];
  explanation?: string;
}

export interface Answer {
  questionId: string;
  selectedAnswer: string[];
  timeSpent: number;
}

interface PracticeTestProps {
  questions: IQuestion[];
  min: number;
  examId?: string | undefined;
}

export default function PracticeTest({ questions, min, examId }: PracticeTestProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<number>>(new Set());
  const [skippedQuestions, setSkippedQuestions] = useState<Set<number>>(new Set());
  const timerRef = useRef<TimerHandle>(null);
  const user = useSelector((state: ReduxState) => state.auth.user);
  const [results, setResults] = useState<IQuizResult[] | null>(null);
  const [submission, setSubmission] = useState<ISubmission | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleTimeUp = useCallback(() => {
    const answerDefault: Answer[] = questions.map((q: IQuestion) => {
      return { questionId: q._id, selectedAnswer: [], timeSpent: 0 };
    });
    handleSubmitTest(answerDefault);
  }, []);

  const handleSubmitTest = async (answersSubmit: Answer[]) => {
    if (loading) return;
    setLoading(true);
    const payload: IAnswerExam = { answers: answersSubmit, timeElapsed: timerRef.current?.getTimeElapsed() || 0, submissionId: examId };
    timerRef.current?.stop();
    try {
      if (user) {
        const answer = await QuizService.submitExamAnswerUser(payload);

        if (answer.data?.results.length) {
          setResults(answer.data.results);
          setSubmission(answer.data.submission);
          setIsCompleted(true);
          return true;
        }
      }
      const answer = await QuizService.submitExamAnswerGuest(payload);
      if (answer.data?.results.length) {
        addLocalSubmission({ ...answer.data.submission });
        setResults(answer.data.results);
        setSubmission(answer.data.submission);
      }
    } catch (error) {
      console.error("Error submitting answers:", error);
    }
    setIsCompleted(true);
    setLoading(false);
  };

  if (!questions.length) return <LoadingPage />;

  const restartTest = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setIsCompleted(false);
    setFlaggedQuestions(new Set());
  };

  if (isCompleted) {
    return (
      <CompletedPractice
        results={results}
        restartTest={restartTest}
        timeElapsed={submission?.timeElapsed || submission?.duration || 0}
        questions={questions}
        correctAnswers={submission?.totalCorrect || 0}
        inCorrectAnswers={questions.length - (submission?.totalCorrect || 0)}
        isSign={!!user}
      />
    );
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const skipped = skippedQuestions.size;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <PracticeHeader
            timerRef={timerRef}
            handleTimeUp={handleTimeUp}
            currentQuestion={currentQuestion}
            sampleQuestions={questions}
            minute={min}
          />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Progress Bar */}
        <QuizProgress progress={progress} />

        {/* Question Card */}
        <ExamGroup
          questions={questions}
          currentQuestion={currentQuestion}
          setAnswers={setAnswers}
          answers={answers}
          setSkippedQuestions={setSkippedQuestions}
          skippedQuestions={skippedQuestions}
          setCurrentQuestion={setCurrentQuestion}
          setFlaggedQuestions={setFlaggedQuestions}
          setIsCompleted={setIsCompleted}
          isCompleted={isCompleted}
          flaggedQuestions={flaggedQuestions}
          handleSubmitTest={handleSubmitTest}
          isLoading={loading}
        />
        {/* Stats Panel */}
        <QuizFooter currentQuestion={currentQuestion} questions={questions} answers={answers} flaggedQuestions={flaggedQuestions} skipped={skipped} />
      </div>
      {/* Cancel Confirmation Modal */}
    </div>
  );
}
