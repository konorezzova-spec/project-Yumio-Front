import { cookies } from "next/headers";
import { api } from "../../api";
import { NextRequest, NextResponse } from "next/server";
import { isAxiosError } from "axios";
import { logErrorResponse } from "../../_utils/utils";

function handleApiError(error: unknown) {
  if (isAxiosError(error)) {
    logErrorResponse(error.response?.data);

    return NextResponse.json(
      {
        error: error.message,
        response: error.response?.data,
      },
      { status: error.response?.status ?? 500 }
    );
  }

  logErrorResponse({ message: (error as Error).message });

  return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
}

type Props = {
  params: Promise<{ id: string }>;
};

export async function POST(request: NextRequest, { params }: Props) {
  try {
    const cookieStore = await cookies();
    const { id } = await params;
    console.log("POST Route Handler reached:", id);
    const res = await api.post(
      `/favorites/${id}`,
      {},
      {
        headers: {
          Cookie: cookieStore.toString(),
          // "Content-Type": "application/json",
        },
      }
    );

    return NextResponse.json(res.data, { status: res.status });
  } catch (error) {
    console.error("POST error:", error);
    return handleApiError(error);
  }
}

export async function DELETE(request: NextRequest, { params }: Props) {
  try {
    const cookieStore = await cookies();
    const { id } = await params;
    console.log("Cookies:", cookieStore.toString());
    console.log("Recipe ID:", id);
    const res = await api.delete(`/favorites/${id}`, {
      headers: {
        Cookie: cookieStore.toString(),
        "Content-Type": "application/json",
      },
    });

    return NextResponse.json(res.data, { status: res.status });
  } catch (error) {
    return handleApiError(error);
  }
}
