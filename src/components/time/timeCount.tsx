"use client";
import { Clock } from "lucide-react";
import { useEffect, useRef, useState, forwardRef, useImperativeHandle, memo } from "react";

export interface TimerHandle {
  getTimeElapsed: () => number;
  stop: () => void; // 👈 thêm stop
}

interface TimerProps {
  duration?: number;
  onTimeUp?: () => void;
}

const TimeOut = forwardRef<TimerHandle, TimerProps>(({ duration, onTimeUp }, ref) => {
  const [displayTime, setDisplayTime] = useState(0);
  const timeElapsedRef = useRef(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null); // 👈 giữ ref cho interval
  const [stopped, setStopped] = useState(false);

  useImperativeHandle(ref, () => ({
    getTimeElapsed: () => timeElapsedRef.current,
    stop: () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
        setStopped(true);
      }
    },
  }));

  useEffect(() => {
    timerRef.current = setInterval(() => {
      timeElapsedRef.current += 1;
      setDisplayTime(timeElapsedRef.current);

      if (duration && timeElapsedRef.current >= duration) {
        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = null;
        onTimeUp?.();
      }
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [duration, onTimeUp]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div>
      <span className={`font-mono text-lg ${stopped ? "text-green-500" : "text-red-600"}`}>
        {stopped ? (
          <Clock className="inline-block w-6 h-6 mr-1 " />
        ) : (
          <div
            className="inline-block w-6 h-6 mt-2 mr-1"
            style={{
              WebkitMask: "url('/images/icons/clock.gif') no-repeat center",
              WebkitMaskSize: "contain",
              backgroundColor: "red",
              marginBottom: "-5%",
            }}
          ></div>
        )}
        {formatTime(displayTime)}
      </span>
      <span className="text-blue-500 mr-2 font-bold text-large"> / {duration ? formatTime(duration) : "∞"} </span>
    </div>
  );
});

TimeOut.displayName = "Time Out";
export default memo(TimeOut);
