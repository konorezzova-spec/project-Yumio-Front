import Modal from "../Modal/Modal";
import css from "./Loader.module.css";

export default function Loader() {
  return (
    <Modal>
      <div className={css.loader} role="status" aria-label="Loading" />
      <p className={css.text}>Loading recipes, please wait...</p>;
    </Modal>
  );
}
