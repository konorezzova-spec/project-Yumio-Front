"use client";

import Modal from "@/components/Modal/Modal";
import Link from "next/link";
import css from "./AccessError.module.css";

interface Props {
  onClose: () => void;
}

export default function AccessError({ onClose }: Props) {
  return (
    <>
      <Modal onClose={onClose}>
        <h2 className={css.h2}>Access Error</h2>
        <p className={css.text}>You need to authorize first</p>
        <div className={css.btn_wrapper}>
          <Link className={css.login} href="/login" onClick={onClose}>
            Log in
          </Link>
          <Link className={css.register} href="/register" onClick={onClose}>
            Register
          </Link>
        </div>
      </Modal>
    </>
  );
}
