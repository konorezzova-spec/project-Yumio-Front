import { QueryClient } from "@tanstack/react-query";

//Щоб не дублювати інвалідацію запитів у Login і Logout
export const invalidateAuthQueries = async (queryClient: QueryClient) => {
  await Promise.all([
    queryClient.invalidateQueries({
      queryKey: ["Recipes"],
    }),
    queryClient.invalidateQueries({
      queryKey: ["Favorites"],
    }),
  ]);
};
