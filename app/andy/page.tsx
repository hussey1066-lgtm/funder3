"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AndyPage() {
  const router = useRouter();

  useEffect(() => {
    router.push("/andy/funding");
  }, [router]);

  return null;
}
