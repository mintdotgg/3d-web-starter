"use client";

import { ThirdwebProvider } from "thirdweb/react";

export function ThirdWebProvider({ children }: { children: React.ReactNode }) {
  return <ThirdwebProvider>{children}</ThirdwebProvider>;
}
