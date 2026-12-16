"use client";

import { useEffect } from "react";
import css from "./Modal.module.css";
import Portal from "../Portal/Portal";

interface ModalProps {
  children: React.ReactNode;
  onClose?: () => void;
}
export default function Modal({ children, onClose }: ModalProps) {
  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose?.();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose?.();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    // <Portal>
    <div className={css.backdrop} onClick={handleBackdropClick}>
      <div className={css.modal} role="dialog" aria-modal="true">
        {onClose && (
          <button
            type="button"
            className={css.button}
            onClick={onClose}
            aria-label="Close modal"
          >
            <svg className={css.svg} width="24" height="24" aria-hidden="true">
              <use href="/symbol-defs.svg#cross" />
            </svg>
          </button>
        )}
        {children}
      </div>
    </div>
    // </Portal>
  );
}
