"use client";

import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  className?: string;
  appName: string;
}

export const Button = ({ children, className: _, appName }: ButtonProps) => {
  return (
    <button
      className={`bg-brand-purple border-8 border-brand-blue text-red-500 px-4 py-2 rounded-md`}
      onClick={() => alert(`Hello from your ${appName} app!`)}
    >
      {children}
    </button>
  );
};
