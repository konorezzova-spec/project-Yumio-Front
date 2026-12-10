import Modal from "@/components/Modal/Modal";
import Link from "next/link";
import { useRouter } from "next/navigation";
import css from "./ErrorWhileSaving.module.css";

export default function ErrorWhileSaving() {
  const router = useRouter();
  const handleClick = () => {
    router.back();
  };
  return (
    <>
      <Modal onClose={handleClick}>
        <h2 className={css.h2}>Error while saving</h2>
        <p className={css.text}>
          To save this recipe, you need to<br></br> authorize first
        </p>
        <div className={css.btn_wrapper}>
          <Link className={css.login} href="/login">
            Log in
          </Link>
          <Link className={css.register} href="/register">
            Register
          </Link>
        </div>
      </Modal>
    </>
  );
}
