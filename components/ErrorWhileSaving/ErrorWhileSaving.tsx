"use client";

import Modal from "@/components/Modal/Modal";
import Link from "next/link";
import css from "./ErrorWhileSaving.module.css";
import { usePathname, useSearchParams, useRouter } from "next/navigation";

interface ErrorWhileSavingProps {
  onClose: () => void;
}

export default function ErrorWhileSaving({ onClose }: ErrorWhileSavingProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const handleLogin = () => {
    const query = searchParams.toString();
    const returnTo = query ? `${pathname}?${query}` : pathname;
    onClose();
    router.push(`/login?redirectTo=${encodeURIComponent(returnTo)}`);
  };
  return (
    <>
      <Modal onClose={onClose}>
        <h2 className={css.h2}>Error while saving</h2>
        <p className={css.text}>
          To save this recipe, you need to<br></br> authorize first
        </p>
        <div className={css.btn_wrapper}>
          <button className={css.login} onClick={handleLogin}>
            Log in
          </button>
          <Link className={css.register} href="/register">
            Register
          </Link>
        </div>
      </Modal>
    </>
  );
}
