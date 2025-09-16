"use client";

import { authClient } from "@repo/auth/client";

export const SignUp = () => {
  const { signUp } = authClient;

  const handleRegister = async () => {
    await signUp.email({
      name: "Aleksandr",
      email: "domosedov.dev@gmail.com",
      password: "LOL0000lol",
    });
  };

  return (
    <div className="border border-dashed p-4">
      <h2>Sign Up</h2>
      <button onClick={handleRegister}>Sign Up</button>
    </div>
  );
};
