import { apiClient } from "./client";

export const adminApi = {
  getStats: async () => {
    return apiClient("/admin/stats", { method: "GET" });
  },

  seedChildren: async () => {
    return apiClient("/admin/seed-children", { method: "POST" });
  },

  deleteUser: async (userId) => {
    return apiClient(`/admin/user/${userId}`, { method: "DELETE" });
  },
};
