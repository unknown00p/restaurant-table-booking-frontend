import axios from "axios";

export const signup = async ({
  email,
  password,
  confirmPassword,
}: {
  email: string;
  password: string;
  confirmPassword: string;
}) => {
  const res = await axios.post(
    `${import.meta.env.VITE_BACKEND_ENDPOINT}/user/register`,
    {
      email,
      password,
      confirmPassword,
    },
  );

  return res;
};

export const signin = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  const res = await axios.post(
    `${import.meta.env.VITE_BACKEND_ENDPOINT}/user/login`,
    {
      email,
      password,
    },
    { withCredentials: true }
  );

  return res;
};

export const signout = async () => {
  const res = await axios.post(
    `${import.meta.env.VITE_BACKEND_ENDPOINT}/user/logout`,
    {},
    {
      withCredentials: true,
    }
  );

  return res;
};

export const getCurrentUser = async () => {
  const res = await axios.get(
    `${import.meta.env.VITE_BACKEND_ENDPOINT}/user/getCurrnentUser`,
    {
      withCredentials: true,
    }
  );

  return res;
};

export const getUserById = async ({ userId }: { userId: string }) => {
  const res = await axios.post(
    `${import.meta.env.VITE_BACKEND_ENDPOINT}/user/getUserById`,
    {
      userId,
    },
    {
      withCredentials: true,
    }
  );

  return res;
};

export const otpConfirmation = async ({
  userId,
  otp,
}: {
  userId: string;
  otp: string;
}) => {
  const res = await axios.post(
    `${import.meta.env.VITE_BACKEND_ENDPOINT}/user/otpConfirmation`,
    {
      userId,
      otp,
    },
    {
      withCredentials:true
    }
  );

  return res;
};

// this is for last
export const refreshAccessToken = async () => {
  const res = await axios.post(
    `${import.meta.env.VITE_BACKEND_ENDPOINT}/user/refreshAccessToken`,
    {},
    {
      withCredentials: true,
    }
  );

  return res;
};

export const resendOtp = async ({ userId }: { userId: any }) => {
  const res = await axios.post(
    `${import.meta.env.VITE_BACKEND_ENDPOINT}/user/resendOtp`,
    {
      userId,
    }
  );

  return res;
};
