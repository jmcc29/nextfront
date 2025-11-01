"use server";
import { apiClient } from "@/utils/services";

/** Pide permisos UMA para un audience (agrupa rs:scope) */
export async function getPermissions(audience: string): Promise<string[]> {
  const r = await apiClient.GET("auth/permissions", { audience });
  const data = await r.json();
  // data = { ok: true, audience, permissions: ["records:launch", ...] }
  return Array.isArray(data?.permissions) ? data.permissions : [];
}

/** util para chequear "recurso:scope" con wildcard */
export function hasPermission(perms: string[], res: string, scope: string) {
  return perms.includes(`${res}:${scope}`) || perms.includes(`${res}:*`);
}
