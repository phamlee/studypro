"use client";
import { useEffect, useRef, useState, forwardRef, useImperativeHandle, memo } from "react";

export interface TimerHandle {
  getTimeElapsed: () => number;
}

interface TimerProps {
  duration?: number;
  onTimeUp?: () => void;
}

const TimeOut = forwardRef<TimerHandle, TimerProps>(({ duration, onTimeUp }, ref) => {
  const [displayTime, setDisplayTime] = useState(0); // chỉ render cho Timer
  const timeElapsedRef = useRef(0);

  useImperativeHandle(ref, () => ({
    getTimeElapsed: () => timeElapsedRef.current,
  }));

  useEffect(() => {
    const timer = setInterval(() => {
      timeElapsedRef.current += 1;
      setDisplayTime(timeElapsedRef.current);

      if (duration && timeElapsedRef.current >= duration) {
        clearInterval(timer);
        onTimeUp?.();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [duration, onTimeUp]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <span className="font-mono text-lg text-red-600">
      <div
        className="inline-block w-6 h-6 mr-2 mt-2"
        style={{
          WebkitMask: "url('/images/icons/clock.gif') no-repeat center",
          WebkitMaskSize: "contain",
          backgroundColor: "red",
        }}
      ></div>
      {formatTime(displayTime)}
    </span>
  );
});

TimeOut.displayName = "Time Out";
export default memo(TimeOut);
