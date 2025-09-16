import { prisma } from "@repo/db";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";

export const auth = betterAuth({
  baseURL: "http://localhost:8080",
  basePath: "/auth",
  trustedOrigins: ["http://localhost:3000", "http://localhost:8080"],
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
  },
  database: prismaAdapter(prisma, {
    provider: "postgresql",
    debugLogs: true,
  }),
});
