"use client";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

export function Button({ variant = "primary", size = "md", className, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
        {
          "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20": variant === "primary",
          "border border-indigo-500 text-indigo-400 hover:bg-indigo-500/10": variant === "outline",
          "text-gray-400 hover:text-gray-100 hover:bg-white/5": variant === "ghost",
          "bg-red-600/20 text-red-400 hover:bg-red-600/30 border border-red-500/30": variant === "danger",
        },
        {
          "text-sm px-3 py-1.5 gap-1.5": size === "sm",
          "text-sm px-4 py-2 gap-2": size === "md",
          "text-base px-6 py-3 gap-2": size === "lg",
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
