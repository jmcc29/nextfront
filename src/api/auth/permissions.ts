"use server";
import { getClientId } from "@/config/env";
import { apiClient } from "@/utils/services";
import { Permission } from "@/utils/interfaces";
/** Pide permisos UMA para un audience (agrupa rs:scope) */
export async function getPermissions(audience: string): Promise<Permission[]> {
  const r = await apiClient.GET("auth/permissions", {audience, clientId: getClientId()} );
  const data : Permission[]  = await r.json();
  console.log(data);
  return data;
}

// export async function evaluatePermission(
//   permission: string,
//   opts?: { audience?: string; clientId?: string }
// ): Promise<boolean> {
//   const audience = opts?.audience ?? process.env.NEXT_PUBLIC_AUDIENCE ?? "";
//   const clientId = opts?.clientId ?? process.env.NEXT_PUBLIC_CLIENT_ID ?? "";
//   if (!audience || !clientId) return false;

//   const perm = normalizePermission(permission);
//   const params = new URLSearchParams({
//     audience,
//     clientId,
//     permission: perm,
//   });

//   try {
//     const r = await apiClient.GET(
//       `auth/evaluate-permission?${params.toString()}`
//     );
//     if (!r.ok) return false;
//     const data = await r.json().catch(() => null);
//     // backend puede responder boolean o { result: boolean }
//     return typeof data === "boolean" ? data : !!data?.result;
//   } catch {
//     return false;
//   }
// }
