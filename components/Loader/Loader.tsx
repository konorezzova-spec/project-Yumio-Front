import Modal from "../Modal/Modal";
import css from "./Loader.module.css";

export default function Loader() {
  return (
    <Modal>
      <div className={css.loader} role="status" aria-label="Loading" />
      <h2 className={css.h2}>Loading... </h2>
      <p className={css.text}>Please wait...</p>
    </Modal>
  );
}
