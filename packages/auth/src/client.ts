import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: "http://localhost:8080",
  basePath: "/auth",
  fetchOptions: {
    credentials: "include",
  },
});
