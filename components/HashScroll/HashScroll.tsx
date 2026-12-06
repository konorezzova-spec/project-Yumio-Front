//клієнтський компонент для обробки якірної навігації

"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export default function HashScroll() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const hash = window.location.hash;

    if (!hash) return;

    const element = document.getElementById(hash.slice(1));

    element?.scrollIntoView({ behavior: "smooth" });
  }, [pathname, searchParams]);

  return null;
}
