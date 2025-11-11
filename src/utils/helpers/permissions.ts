import type { Permission } from "@/utils/interfaces"; // o donde tengas la interfaz
import { redirect } from "next/navigation";
import { getPermissions } from "@/api/auth/permissions";
import { getClientId } from "@/config/env";

const AUDIENCE = getClientId();

/** Devuelve true si en perms existe un item con ese rsname y contiene ese scope */
export function canFromList(
  perms: Permission[],
  rsname: string,
  scope: string
): boolean {
  const p = perms.find((x) => x.rsname === rsname);
  return !!p && p.scopes.includes(scope);
}

// export async function requirePermission(
//   rsname: string,
//   scope: string,
//   fallback: string = "/inicio"
// ) {
//   const perms = await getPermissions(AUDIENCE);  // lee cookie sid en SSR via apiClient
//   if (!canFromList(perms, rsname, scope)) {
//     redirect(fallback);
//   }
// }