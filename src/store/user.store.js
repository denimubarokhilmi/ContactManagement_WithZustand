import { create } from "zustand";
import { user } from "../data/user.js";

const useUserStore = create((set) => ({
  userList: [...user],
  currentUser: null,

  login: (username, password) =>
    set((state) => {
      const found = state.userList.find(
        (u) => u.username === username && u.password === password,
      );
      return { currentUser: found || null };
    }),

  logout: () => set({ currentUser: null }),

  register: (payload) =>
    set((state) => ({
      userList: [...state.userList, { ...payload, id: Date.now() }],
    })),

  updateUser: (payload) =>
    set((state) => ({
      currentUser: { ...state.currentUser, ...payload },
      userList: state.userList.map((u) =>
        u.id === state.currentUser?.id ? { ...u, ...payload } : u,
      ),
    })),
}));

export { useUserStore };
