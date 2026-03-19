"use client";

import { useEffect } from "react";
import { initMocks } from "@/mocks";

export function MswProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const isDevelopment = process.env.NODE_ENV === "development";
    const isMockingEnabled = process.env.NEXT_PUBLIC_API_MOCKING === "enabled";

    if (!isDevelopment || !isMockingEnabled) {
      return;
    }

    void initMocks();
  }, []);

  return <>{children}</>;
}
