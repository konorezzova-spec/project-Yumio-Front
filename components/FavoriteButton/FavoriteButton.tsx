"use client";

import { useAuthStore } from "@/lib/store/authStore";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { addToFavorites } from "@/lib/api/clientApi";
import toast from "react-hot-toast";
import ErrorWhileSaving from "../ErrorWhileSaving/ErrorWhileSaving";
import css from "./FavoriteButton.module.css";
import Loader from "../Loader/Loader";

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

  const { mutate, isPending } = useMutation({
    mutationFn: () => addToFavorites(recipeId),

    onSuccess: data => {
      setIsFavorite(true);
      toast.success(data.message);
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

    if (isFavorite) return;

    mutate();
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={css.favorite_button}
        disabled={isPending || isFavorite}
        aria-pressed={isFavorite}
      >
        {isPending ? (
          <Loader />
        ) : (
          <>
            {isFavorite ? "Unsave" : "Save"}
            <svg className={css.icon} width="14" height="18" aria-hidden="true">
              <use href="/symbol-defs.svg#favorite" />
            </svg>
          </>
        )}
      </button>

      {showError && <ErrorWhileSaving />}
    </>
  );
}
