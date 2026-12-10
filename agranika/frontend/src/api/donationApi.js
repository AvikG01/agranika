import { apiClient } from "./client";

export const donationApi = {
  donate: async ({ name, phone, amount, gifts, paymentMethod }) => {
    return apiClient("/donation/donate", {
      body: { name, phone, amount, gifts, paymentMethod },
    });
  },

  getHistory: async () => {
    return apiClient("/donation/history", { method: "GET" });
  },
};
