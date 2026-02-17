"use client";

import React from "react";
import { cn } from "@/lib/utils";

type LibraryButtonProps = {
  onClick: () => void;
  variant: "add" | "edit" | "remove";
  children: React.ReactNode;
};

export default function LibraryButton({
  onClick,
  variant,
  children,
}: LibraryButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-4 py-2 rounded-md text-white font-medium cursor-pointer",
        variant === "add" && "bg-blue-600 hover:bg-blue-700",
        variant === "edit" && "bg-amber-600 hover:bg-amber-700",
        variant === "remove" && "bg-red-600 hover:bg-red-700"
      )}
    >
      {children}
    </button>
  );
}
