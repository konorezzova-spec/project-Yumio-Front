"use client";

import { useAuthStore } from "@/lib/store/authStore";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { addToFavorites, removeFromFavorites } from "@/lib/api/clientApi";
import toast from "react-hot-toast";
import ErrorWhileSaving from "../ErrorWhileSaving/ErrorWhileSaving";
import css from "./FavoriteButton.module.css";
import Loader from "../Loader/Loader";
import { useRouter } from "next/navigation";

type Props = {
  recipeId: string;
  initialIsFavorite?: boolean;
};

export default function FavoriteButton({
  recipeId,
  initialIsFavorite = false,
}: Props) {
  const [isFavorite, setIsFavorite] = useState(initialIsFavorite);

  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const [showError, setShowError] = useState(false);
  const router = useRouter();

  const { mutate, isPending } = useMutation({
    mutationFn: (action: "add" | "remove") => {
      return action === "add"
        ? addToFavorites(recipeId)
        : removeFromFavorites(recipeId);
    },
    onSuccess: (data, action) => {
      setIsFavorite(action === "add");
      toast.success(data.message);
      // Оновлюємо серверні компоненти
      router.refresh();
    },

    onError: () => {
      toast.error("Не вдалося додати рецепт до улюблених");
    },
  });

  const handleClick = () => {
    if (!isAuthenticated) {
      setShowError(true);
      return;
    }

    mutate(isFavorite ? "remove" : "add");
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={css.favorite_button}
        disabled={isPending}
        aria-pressed={isFavorite}
      >
        {isPending ? (
          <Loader />
        ) : (
          <>
            {isFavorite ? "Unsave" : "Save"}
            <svg
              className={`${css.icon} ${isFavorite ? css.icon_saved : ""}`}
              width="14"
              height="18"
              aria-hidden="true"
            >
              <use href="/symbol-defs.svg#favorite" />
            </svg>
          </>
        )}
      </button>

      {showError && <ErrorWhileSaving onClose={() => setShowError(false)} />}
    </>
  );
}
