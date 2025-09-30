"use client";
import React, { useState } from "react";

import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { ReduxState } from "@/store";
import PracticeSelection, { PracticeConfig } from "@/components/practice-page/practice-selection";
import PracticeTest from "@/components/practice-page";

export default function Practice() {
  const user = useSelector((state: ReduxState) => state.auth.user);
  const router = useRouter();
  const [start, setStart] = useState<boolean>(!user);

  function onBack() {
    router.push("/");
  }
  const handleStartPractice = (config: PracticeConfig) => {
    // Store practice configuration and start test
    setStart(true);
    console.log("Starting practice with config:", config);
  };
  if (!start) {
    return <PracticeSelection isSignedIn={!!user} onBack={onBack} onStartPractice={handleStartPractice} />;
  }

  return <PracticeTest />;
}
