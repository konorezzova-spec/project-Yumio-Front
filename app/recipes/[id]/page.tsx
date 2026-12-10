import Container from "@/components/Container/Container";
import FavoriteButton from "@/components/FavoriteButton/FavoriteButton";
import { fetchRecipeById, RecipeWithFavoriteStatus } from "@/lib/api/serverApi";
import { QueryClient } from "@tanstack/react-query";
import type { Metadata } from "next";
import Image from "next/image";
import css from "./RecipePage.module.css";
import Loader from "@/components/Loader/Loader";
import { Suspense } from "react";
import NotFound from "@/app/(privat routes)/profile/not-found";

export const instant = false;
const SITE_URL = process.env.SITE_URL || "/";

interface RecipePageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: RecipePageProps): Promise<Metadata> {
  const { id } = await params;

  const recipe = await fetchRecipeById(id);

  return {
    title: `${recipe.title} | Yumio`,
    description: recipe.description.slice(0, 100),
    openGraph: {
      title: recipe.title,
      description: recipe.description,
      url: `${SITE_URL}/recipes/${id}`,
      images: [
        {
          url: recipe.thumb,
          width: 1200,
          height: 630,
          alt: recipe.title,
        },
      ],
    },
  };
}

export default async function RecipeViewPage({ params }: RecipePageProps) {
  const { id } = await params;

  const queryClient = new QueryClient();

  const recipe = await queryClient.query<RecipeWithFavoriteStatus>({
    queryKey: ["recipe", id],
    queryFn: () => fetchRecipeById(id),
  });

  return (
    <Suspense fallback={<Loader />}>
      {!recipe && <NotFound />}
      {recipe && (
        <Container className={css.container}>
          <div className={css.image_container}>
            <Image
              src={
                recipe.thumb ||
                "https://res.cloudinary.com/rvojizer/image/upload/v1793553598/Default_dish.webp"
              }
              alt="Recipe image"
              className={css.image}
              fill
              loading="eager"
              sizes="(min-width: 1440px) 100vw, (min-width: 768px)100vw, 100vw"
            ></Image>
          </div>
          <h1>{recipe.title}</h1>
          <div className={css.gen_info_wrapper}>
            <div className={css.gen_info}>
              <h2>General informations</h2>
              <ul className={css.gen_info_list}>
                <li className={css.gen_info_item}>
                  <span>Category: </span> {recipe.category} min
                </li>
                <li className={css.gen_info_item}>
                  <span>Cooking time: </span>
                  {recipe.time} minutes
                </li>
                <li className={css.gen_info_item}>
                  <span>Caloric content: </span>
                  Approximately - kcal per serving
                </li>
              </ul>
            </div>

            <FavoriteButton
              recipeId={recipe._id}
              initialIsFavorite={recipe.isFavorite}
            />
          </div>
        </Container>
      )}
    </Suspense>
  );
}
