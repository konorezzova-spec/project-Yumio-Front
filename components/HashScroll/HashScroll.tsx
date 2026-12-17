//клієнтський компонент для обробки якірної навігації

"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export default function HashScroll() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    console.log("HashScroll спрацював", pathname);
    console.log("До прокрутки:", window.scrollY);

    const hash = window.location.hash;

    requestAnimationFrame(() => {
      if (hash) {
        const element = document.getElementById(hash.slice(1));

        element?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      } else {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: "smooth",
        });
      }
    });
  }, [pathname, searchParams]);

  return null;
}
