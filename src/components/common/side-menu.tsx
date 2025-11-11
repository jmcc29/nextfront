// src/components/nav/side-menu.tsx
"use client";

import { Listbox, ListboxItem } from "@heroui/listbox";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useMemo } from "react";
import { usePermissions } from "@/utils/context/permissionsContext";

export type SideItem = {
  label: string;
  href: string;
  icon?: ReactNode;
  rsname?: string;   // opcional → sólo si requiere permiso
  scope?: string;    // opcional → sólo si requiere permiso
};

export default function SideMenu({ items }: { items: SideItem[] }) {
  const pathname = usePathname();
  const router = useRouter();
  const { can } = usePermissions();

  // Filtra: público si no define rsname/scope; si define ambos, requiere permiso
  const visibleItems = useMemo(() => {
    return items.filter((it) => {
      if (!it.rsname || !it.scope) return true;       // público por defecto
      return can(it.rsname, it.scope);                // mostrar sólo si tiene permiso
    });
  }, [items, can]);

  const selected = useMemo(() => {
    const active = visibleItems.find(
      (i) => pathname === i.href || pathname.startsWith(i.href + "/"),
    );
    return active ? new Set([active.href]) : new Set<string>();
  }, [pathname, visibleItems]);

  if (visibleItems.length === 0) return null;

  return (
    <nav className="w-full max-w-[240px]">
      <Listbox
        aria-label="Navegación"
        variant="flat"
        className="bg-white rounded-md border"
        selectionMode="single"
        selectedKeys={selected}
        hideSelectedIcon
        itemClasses={{
          base: [
            "data-[hover=true]:bg-default-100",
            "data-[pressed=true]:opacity-90",
            "data-[selected=true]:bg-default-100",
          ],
          title: "text-sm",
        }}
      >
        {visibleItems.map((it) => (
          <ListboxItem
            key={it.href}
            textValue={it.label}
            onPress={() => router.push(it.href)}
          >
            <div className="flex items-center gap-2">
              {it.icon}
              <span>{it.label}</span>
            </div>
          </ListboxItem>
        ))}
      </Listbox>
    </nav>
  );
}
