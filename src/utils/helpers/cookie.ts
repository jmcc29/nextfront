"use server";

import { cookies } from "next/headers";

import { ResponseData } from "@/utils/interfaces";

export async function getCookie(nameCookie: string): Promise<any> {
  const cookieStore = await cookies();
  const cookie = cookieStore.get(nameCookie);

  if (!cookie) {
    return undefined;
  }

  return cookie.value;
}
