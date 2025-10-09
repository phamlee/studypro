"use client";
import React, { useState, useRef, useEffect } from "react";
import { Mail, CheckCircle, RefreshCw, UserX2Icon } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import UserService from "@/services/api/auth.api";
import SignHeader from "@/components/header/sign.header";
import { useDispatch } from "react-redux";
import { setUser } from "@/redux/authSlice";
import ReduxLayout from "@/components/layout/redux.layout";

function Content() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token");
  const username = searchParams.get("username");

  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isResending, setIsResending] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [isVerified, setIsVerified] = useState(false);
  const fetchedRef = useRef(false);
  const dispatch = useDispatch();

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Countdown timer
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);
  useEffect(() => {
    if (!token || fetchedRef.current) return;
    fetchedRef.current = true;

    const fetchUser = async () => {
      try {
        const user = await UserService.getUserDetail(token);
        if (user?.data) {
          user.data.accessToken = token;
          dispatch(setUser(user.data));
          router.push("/");
        }
      } catch (err) {
        console.error("Lỗi khi gọi API:", err);
      }
    };

    fetchUser();
  }, [token, dispatch, router]);
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleInputChange = (index: number, value: string) => {
    if (value.length > 1) return; // Only allow single digit
    if (!/^\d*$/.test(value)) return; // Only allow numbers

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    setError("");

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit when all fields are filled
    if (newCode.every((digit) => digit !== "") && value) {
      handleVerify(newCode);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace") {
      if (code[index]) {
        // Xóa ô hiện tại
        const newCode = [...code];
        newCode[index] = "";
        setCode(newCode);
      } else if (index > 0) {
        // Quay lại ô trước
        inputRefs.current[index - 1]?.focus();
      }
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    const newCode = [...code];

    for (let i = 0; i < pastedData.length && i < 6; i++) {
      newCode[i] = pastedData[i];
    }

    setCode(newCode);

    // Focus the next empty input or the last input
    const nextEmptyIndex = newCode.findIndex((digit) => digit === "");
    const focusIndex = nextEmptyIndex === -1 ? 5 : nextEmptyIndex;
    inputRefs.current[focusIndex]?.focus();

    // Auto-submit if all fields are filled
    if (newCode.every((digit) => digit !== "")) {
      handleVerify(newCode);
    }
  };

  const handleVerify = async (codeToVerify = code) => {
    const codeString = codeToVerify.join("");
    if (codeString.length !== 6) {
      setError("Please enter the complete 6-digit code");
      return;
    }

    setIsLoading(true);
    setError("");

    if (!username) {
      setError("Invalid User name. Please sign in.");
      return false;
    }
    try {
      // Simulate API call
      const signin = await UserService.verify({ email: username, code: codeString });
      if (!signin) return;
      if (signin.data) {
        dispatch(setUser(signin?.data));
      }
      setIsVerified(true);
    } catch {
      setError("Verification failed. Please try again.");
    }
    setIsLoading(false);
  };

  const handleResendCode = async () => {
    setIsResending(true);
    setError("");
    if (!username) {
      setError("Invalid User name. Please sign in.");
      return false;
    }
    try {
      // Simulate API call
      await UserService.resendCode(username);
      setTimeLeft(300); // Reset timer
      setCode(["", "", "", "", "", ""]); // Clear code
      inputRefs.current[0]?.focus(); // Focus first input
    } catch {
      setError("Failed to resend code. Please try again.");
    } finally {
      setIsResending(false);
    }
  };

  if (isVerified || !username) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full text-center">
          {username ? (
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Verification Successful!</h2>
              <p className="text-gray-600 mb-6">Your email has been verified successfully.</p>
              <div className="">
                <div className="rounded mx-auto flex gap-2 flex-row-reverse">
                  <button
                    onClick={() => router.replace("dashboard")}
                    type="submit"
                    className="animate-bounce w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed "
                  >
                    Dashboard
                  </button>
                  <button
                    onClick={() => router.replace("/")}
                    type="submit"
                    className="animate-bounce w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed "
                  >
                    Home
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <UserX2Icon className="w-10 h-10 text-red-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Register now!</h2>
              <p className="text-gray-600 mb-6">Your email not register in app.</p>
              <div className="">
                <div className="rounded mx-auto flex gap-2 flex-row-reverse">
                  <button
                    onClick={() => router.replace("signup")}
                    type="submit"
                    className="animate-bounce w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed "
                  >
                    Register
                  </button>
                  <button
                    onClick={() => router.replace("/")}
                    type="submit"
                    className="animate-bounce w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed "
                  >
                    Home
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <SignHeader backLink="/signin" />

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleVerify();
            }}
          >
            {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">{error}</div>}

            {/* Code Input */}
            <div className="mb-6 text-black">
              <label className="block text-sm font-medium text-gray-700 mb-4 text-center">Enter Verification Code</label>
              <div className="flex justify-center space-x-3" onPaste={handlePaste}>
                {code.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => {
                      inputRefs.current[index] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleInputChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className="w-12 h-12 text-center text-xl font-bold border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    disabled={isLoading}
                  />
                ))}
              </div>
            </div>

            {/* Timer */}
            <div className="text-center mb-6">
              <p className="text-sm text-gray-600">
                Code expires in{" "}
                <span className={`font-mono font-semibold ${timeLeft < 60 ? "text-red-600" : "text-gray-900"}`}>{formatTime(timeLeft)}</span>
              </p>
            </div>

            {/* Verify Button */}
            <button
              type="submit"
              disabled={isLoading || code.some((digit) => digit === "")}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                <>
                  <CheckCircle className="w-5 h-5" />
                  <span>Verify Code</span>
                </>
              )}
            </button>
          </form>

          {/* Resend Code */}
          <div className="mt-6 text-center">
            <p className="text-gray-600 mb-3">Didn&apos;t receive the code?</p>
            <button
              onClick={handleResendCode}
              disabled={isResending || timeLeft > 240} // Allow resend after 1 minute
              className="text-blue-600 hover:text-blue-500 font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 mx-auto"
            >
              {isResending ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Mail className="w-4 h-4" />
                  <span>Resend Code</span>
                </>
              )}
            </button>
            {timeLeft > 240 && <p className="text-xs text-gray-500 mt-2">You can resend the code in {formatTime(timeLeft - 240)}</p>}
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Need Help?</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <p>• Check your spam/junk folder if you don&apos;t see the email</p>
            <p>• Make sure you entered the correct email address</p>
            <p>• The code is valid for 5 minutes only</p>
            <p>• Contact support if you continue having issues</p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default function VerifyAccount() {
  return (
    <ReduxLayout>
      <Content />
    </ReduxLayout>
  );
}
