"use server";

import { redirect } from "next/navigation";
import { getPermissions } from "@/api/auth/permissions";
import { canFromList } from "@/utils/helpers/permissions";
import { getClientId } from "@/config/env";

const AUDIENCE = getClientId();

export async function requirePermission(
  rsname: string,
  scope: string,
  fallback: string = "/inicio"
) {
  const perms = await getPermissions(AUDIENCE);  // lee cookie sid en SSR via apiClient
  if (!canFromList(perms, rsname, scope)) {
    redirect(fallback);
  }
}
