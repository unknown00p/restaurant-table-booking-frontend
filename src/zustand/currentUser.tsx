import { create } from "zustand";

type UserData = any;

type CurrentUserStore = {
  userData: UserData | null;
  setUserData: (data: UserData) => void;
  loading: boolean;
  setLoading: (bool: boolean) => void;
};

export const useCurrentUser = create<CurrentUserStore>((set) => ({
  userData: null,
  loading: true,

  setUserData: (data) =>
    set(() => ({
      userData: data,
    })),

  setLoading: (bool) =>
    set(() => ({
      loading: bool,
    })),
}));
