"use client";

import { useEffect } from "react";
import css from "./Modal.module.css";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";

interface ModalProps {
  children: React.ReactNode;
}
export default function Modal({ children }: ModalProps) {
  const router = useRouter();

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      router.back();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        router.back();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, []);

  return createPortal(
    <div
      className={css.backdrop}
      role="dialog"
      onClick={handleBackdropClick}
      aria-modal="true"
    >
      <div className={css.modal}>
        <button
          type="button"
          className={css.button}
          onClick={() => router.back()}
        >
          <svg className={css.svg} width="24" height="24" aria-hidden="true">
            <use href="/symbol-defs.svg#cross" />
          </svg>
        </button>
        {children}
      </div>
    </div>,
    document.body
  );
}
