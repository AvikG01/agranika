import { apiClient } from "./client";

export const sponsorApi = {
  getSummary: async () => {
    return apiClient("/sponsors/summary", { method: "GET" });
  },

  createSponsorship: async ({ firstName, lastName, phone, children, interval }) => {
    return apiClient("/sponsors/sponsor", {
      body: { firstName, lastName, phone, children: Number(children), interval },
    });
  },
};
