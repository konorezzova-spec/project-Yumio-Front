"use client";

import Modal from "@/components/Modal/Modal";
import css from "./LogoutMessage.module.css";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/lib/store/authStore";
import { logout } from "@/lib/api/clientApi";
import Portal from "../Portal/Portal";

interface Props {
  onClose: () => void;
}

export default function LogoutMessage({ onClose }: Props) {
  const router = useRouter();
  const queryClient = useQueryClient();
  // Отримуємо метод очищення глобального стану
  const clearIsAuthenticated = useAuthStore(
    state => state.clearIsAuthenticated
  );
  const handleLogout = async () => {
    // Викликаємо logout
    await logout();
    // Чистимо глобальний стан
    clearIsAuthenticated();

    // Видаляємо приватні дані
    queryClient.removeQueries({
      queryKey: ["Favorites"],
    });
    // Оновлюємо список рецептів
    await queryClient.invalidateQueries({
      queryKey: ["Recipes"],
    });

    // Виконуємо навігацію на сторінку авторизації
    onClose();
    router.push("/login");
  };
  return (
    <Portal>
      <Modal onClose={onClose}>
        <h2 className={css.h2}>Are you shure?</h2>
        <p className={css.text}>We will miss you!</p>
        <div className={css.btn_wrapper}>
          <button className={css.logout} onClick={handleLogout}>
            Log out
          </button>
          <button className={css.cancel} onClick={onClose}>
            Cancel
          </button>
        </div>
      </Modal>
    </Portal>
  );
}
