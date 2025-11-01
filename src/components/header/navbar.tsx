// src/components/server/Navbar.tsx
import { Navbar as HNavbar, NavbarBrand, NavbarContent, NavbarItem } from "@heroui/navbar";
import Link from "next/link";
import UserComponent from "@/components/header/user";
import type { User as UserInterface } from "@/utils/interfaces";

export interface NavItem {
  label: string;
  href: string;
}

interface Props {
  user: UserInterface | null;
  items?: NavItem[];
}

export default function Navbar({ user, items = [] }: Props) {
  return (
    <HNavbar maxWidth="xl" position="static" className="shadow-sm">
      <NavbarBrand>
        <Link href="/inicio" className="font-semibold text-green-700">
          Demo Recursos
        </Link>
      </NavbarBrand>

      {items.length > 0 && (
        <NavbarContent justify="center">
          {items.map((item) => (
            <NavbarItem key={item.href}>
              <Link href={item.href} className="text-sm hover:text-green-700">
                {item.label}
              </Link>
            </NavbarItem>
          ))}
        </NavbarContent>
      )}

      <NavbarContent justify="end">
        {user && <UserComponent user={user} />}
      </NavbarContent>
    </HNavbar>
  );
}
