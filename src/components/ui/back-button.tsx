"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface BackButtonProps {
  href?: string;
  className?: string;
}

export function BackButton({ href = "/", className }: BackButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2 px-3 py-2 text-sm text-white/60 hover:text-white bg-black/40 hover:bg-black/60 backdrop-blur-sm rounded-lg transition-colors",
        className
      )}
    >
      <ArrowLeft className="w-4 h-4" />
      <span>Back</span>
    </Link>
  );
}
