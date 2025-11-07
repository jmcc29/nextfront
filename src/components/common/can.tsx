"use client";
import { ReactNode } from "react";
import { usePermissions } from "@/utils/context/permissionsContext";

export function Can({
  rsname,
  scope,
  children,
  fallback = null,
}: {
  rsname: string;
  scope: string;
  children: ReactNode;
  fallback?: ReactNode;
}) {
  const { can } = usePermissions();
  return can(rsname, scope) ? <>{children}</> : <>{fallback}</>;
}
