import { apiClient } from "./client";

export const contactApi = {
  sendMessage: async ({ name, phone, message }) => {
    return apiClient("/contact/contacts", {
      body: { name, phone, message },
    });
  },
};
