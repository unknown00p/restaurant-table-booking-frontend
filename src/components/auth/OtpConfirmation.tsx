import { useMutation } from "@tanstack/react-query";
import { otpConfirmation, resendOtp } from "../../api/auth.api";
import { useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";

export default function OtpConfirmation() {
  const [otpNumber, setOtpNumber] = useState("");
  const { userId } = useParams();
  const navigate = useNavigate();
    const location = useLocation();

  if (!userId) {
    throw new Error("User ID is missing from URL parameters.");
  }

  const mutation = useMutation({
    mutationFn: otpConfirmation,
    onSuccess: () => {
      const from = location.state?.from;
      const fullPath = from?.pathname + from?.search || "/";
      navigate(fullPath);
    },
    onError: (error) => {
      console.log("error while signIn up", error);
    },
  });

  function submitData(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    mutation.mutate({ otp: otpNumber, userId: String(userId) });
  }

  const resendOtpMutation = useMutation({
    mutationFn: resendOtp,
    onSuccess: (data) => {
      console.log(data);
    },
    onError: (error) => {
      console.log("error while signIn up", error);
    },
  });

  const resendLoading = false;
  function handleResendOtp(e: React.MouseEvent<HTMLButtonElement, MouseEvent>) {
    e.preventDefault();
    resendOtpMutation.mutate({ userId });
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 space-y-6">
        <h2 className="text-3xl font-semibold text-center text-gray-800">
          OTP Verification
        </h2>

        <p className="text-center text-gray-600">
          Enter the OTP code sent to your email
        </p>

        <form onSubmit={submitData} className="space-y-5">
          <input
            type="text"
            maxLength={6}
            onChange={(e) => setOtpNumber(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-center text-lg tracking-widest"
            placeholder="000000"
          />

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            {mutation.isPending ? "Verifying..." : "Verify"}
          </button>
        </form>

        <div className="text-center text-sm text-gray-600">
          Didn’t receive the code?{" "}
          <button
            type="button"
            onClick={(e) => handleResendOtp(e)}
            disabled={resendOtpMutation.isPending}
            className="text-indigo-600 hover:underline font-medium disabled:opacity-50"
          >
            {resendOtpMutation.isPending ? "Resending..." : "Resend OTP"}
          </button>
        </div>
      </div>
    </div>
  );
}
