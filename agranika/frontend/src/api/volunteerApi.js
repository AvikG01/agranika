import { apiClient } from "./client";

export const volunteerApi = {
  apply: async ({ fullName, phone, age, address, interest, message }) => {
    return apiClient("/volunteer/apply", {
      body: { fullName, phone, age: Number(age), address, interest, message },
    });
  },
};
