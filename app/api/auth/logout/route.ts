import { NextResponse } from "next/server";
import { api } from "../../api";
import { cookies } from "next/headers";
import { isAxiosError } from "axios";
import { logErrorResponse } from "../../_utils/utils";
import { revalidatePath } from "next/cache";

export async function POST() {
  try {
    const cookieStore = await cookies();

    // Передаємо бекенду всі cookies, зокрема sessionId
    await api.post("auth/logout", null, {
      headers: {
        Cookie: cookieStore.toString(),
      },
    });

    // Видаляємо всі cookies авторизації
    cookieStore.delete("sessionId");
    cookieStore.delete("accessToken");
    cookieStore.delete("refreshToken");

    //дозволяє інвалідувати кеш усього дерева маршрутів
    revalidatePath("/", "layout");

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    if (isAxiosError(error)) {
      logErrorResponse(error.response?.data);
      return NextResponse.json(
        { error: error.message, response: error.response?.data },
        { status: error.status }
      );
    }
    logErrorResponse({ message: (error as Error).message });
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
