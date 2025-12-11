import { useMutation } from "@tanstack/react-query";
import { signin } from "../../api/auth.api";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCurrentUser } from "../../zustand/currentUser";
import { useLocation } from "react-router-dom";

export default function Signin() {
  const [signinData, setSigninData] = useState({
    email: "",
    password: "",
  });
  const setUserData = useCurrentUser((state) => state.setUserData);
  const location = useLocation();

  const navigate = useNavigate();

  // const mutation = useMutation({
  //   mutationFn: signin,
  //   onSuccess: (data) => {
  //     const alldata = data?.data.data;
  //     setUserData(data?.data.data);
  //     if (alldata.type == "signup" || !alldata?.user.emailVerified) {
  //       navigate(`/otp-confirmation/${alldata?.user._id}`);
  //     } else {
  //       const from = location.state?.from;
  //       const fullPath = from?.pathname + from?.search || "/";
  //       navigate(fullPath);
  //     }
  //   },
  //   onError: (error) => {
  //     console.log("error while signIn up", error);
  //   },
  // });
  const mutation = useMutation({
    mutationFn: signin,
    onSuccess: (data) => {
      // const alldata = data?.data.data;
      setUserData(data?.data.data);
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
    mutation.mutate({ email: signinData.email, password: signinData.password });
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Get Started
        </h2>

        <form onSubmit={submitData} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              onChange={(e) =>
                setSigninData((prev) => ({ ...prev, email: e.target.value }))
              }
              className="w-full px-4 py-2 text-black border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              placeholder="name@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              onChange={(e) =>
                setSigninData((prev) => ({ ...prev, password: e.target.value }))
              }
              className="w-full px-4 py-2 border text-black border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              placeholder="••••••••"
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span className="ml-2 text-sm text-gray-600">Remember me</span>
            </label>
            <a
              href="#"
              className="text-sm text-indigo-600 hover:text-indigo-500"
            >
              Forgot password?
            </a>
          </div>

          {mutation.isPending ? (
            <button
              type="submit"
              disabled
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition-colors"
            >
              Loading...
            </button>
          ) : (
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition-colors"
            >
              Continue
            </button>
          )}
        </form>

        <div className="text-center pt-2">
          <p className="text-sm text-gray-600">
            Don't have an account?{" "}
            <button
              onClick={() => navigate("/signup")}
              className="font-semibold text-indigo-600 hover:text-indigo-800 transition duration-150 ease-in-out"
            >
              Sign up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
