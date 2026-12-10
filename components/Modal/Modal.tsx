"use client";

import { useEffect } from "react";
import css from "./Modal.module.css";
import { createPortal } from "react-dom";

interface ModalProps {
  onClose: () => void;
  children: React.ReactNode;
}
export default function Modal({ onClose, children }: ModalProps) {
  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return createPortal(
    <div
      className={css.backdrop}
      role="dialog"
      onClick={handleBackdropClick}
      aria-modal="true"
    >
      <div className={css.modal}>
        <button type="button" className={css.button} onClick={onClose}>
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
