import { Outlet } from "react-router-dom";
import { useCurrentUser } from "../zustand/currentUser";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { resendOtp } from "../api/auth.api";
import { useLocation } from "react-router-dom";

export function ProtectedRoute() {
  const navigate = useNavigate();
  const userData = useCurrentUser((state) => state.userData);
  const isLoading = useCurrentUser((state) => state.loading);
  const location = useLocation();

  useEffect(() => {
    async function asyncFunc() {
      if (!userData && isLoading == false) {
        navigate("/signup", { state: { from: location } });
        return;
      }

      if (userData && !userData?.emailVerified) {
        const res = await resendOtp({ userId: userData?._id });
        if (res) {
          navigate(`/otp-confirmation/${userData?.user._id}`);
        }
      }
    }

    asyncFunc();
  }, [userData, navigate, isLoading]);

  return <Outlet />;
}

export function AdminsProtectedRoute() {
  const navigate = useNavigate();
  const userData = useCurrentUser((state) => state.userData);

  useEffect(() => {
    if (!userData) {
      navigate("/signup");
    } else if (userData?.role !== "admin") {
      navigate("/");
    }
  }, [userData, navigate]);

  return <Outlet />;
}
