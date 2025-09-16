"use client";

import { authClient } from "@repo/auth/client";

export const SignIn = () => {
  const { signIn } = authClient;

  const handleRegister = async () => {
    await signIn.email({
      email: "domosedov.dev@gmail.com",
      password: "LOL0000lol",
    });
  };

  return (
    <div className="border border-dashed p-4">
      <h2>Sign In</h2>
      <button onClick={handleRegister}>Sign In</button>
    </div>
  );
};
