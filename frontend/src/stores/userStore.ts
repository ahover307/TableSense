'use client';

import { create } from "zustand";
import { AuthLevel, UserObject } from "@/_api/Routes/Auth/Auth.schemas";
import { persist } from "zustand/middleware";

type UserStore = {
  user: UserObject | null;
  setUser: (user: UserObject | null) => void;
  isDm: () => boolean;
  isPlayer: () => boolean;
};

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      user: null,
      setUser: (user) => set({ user }),
      isDm: () => {
        const user = get().user;
        return user !== null && user.authLevel === AuthLevel.DM;
      },
      isPlayer: () => {
        const user = get().user;
        return user !== null && user.authLevel === AuthLevel.PLAYER;
      },
    }),
    { name: "userStore" },
  ),
);
