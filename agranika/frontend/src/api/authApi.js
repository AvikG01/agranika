import { apiClient } from "./client";

export const authApi = {
  signup: async ({ name, email, password, phone }) => {
    return apiClient("/auth/signup", {
      body: { name, email, password, phone, role: "user" },
    });
  },

  login: async ({ email, password }) => {
    return apiClient("/auth/login", {
      body: { email, password },
    });
  },

  logout: async () => {
    try {
      return await apiClient("/auth/logout", { method: "POST" });
    } catch (e) {
      console.warn("Server logout notification failed, clearing local state", e);
      return { message: "Local session ended" };
    }
  },
};
