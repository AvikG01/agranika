import { apiClient } from "./client";

export const sponsorApi = {
  createSponsorship: async ({ firstName, lastName, phone, children, interval }) => {
    return apiClient("/sponsors/sponsor", {
      body: { firstName, lastName, phone, children: Number(children), interval },
    });
  },
};
