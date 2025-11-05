// src/components/nav/side-menu.tsx
"use client";

import { Listbox, ListboxItem } from "@heroui/listbox";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useMemo } from "react";

export type SideItem = {
  label: string;
  href: string;
  icon?: ReactNode;
};

export default function SideMenu({ items }: { items: SideItem[] }) {
  const pathname = usePathname();
  const router = useRouter();

  const selected = useMemo(() => {
    const active = items.find(i => pathname === i.href || pathname.startsWith(i.href + "/"));
    return active ? new Set([active.href]) : new Set<string>();
  }, [pathname, items]);

  return (
    <nav className="w-full max-w-[240px]">
      <Listbox
        aria-label="Navegación"
        variant="flat"
        className="bg-white rounded-md border"
        selectionMode="single"
        selectedKeys={selected}
        hideSelectedIcon   // ← oculta el “tick” del item seleccionado
        itemClasses={{
          base: [
            "data-[hover=true]:bg-default-100",
            "data-[pressed=true]:opacity-90",
            "data-[selected=true]:bg-default-100", // resalta sin check
          ],
          title: "text-sm",
        }}
      >
        {items.map((it) => (
          <ListboxItem
            key={it.href}
            textValue={it.label}
            onPress={() => router.push(it.href)}   // ← navegación fiable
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
