// Server Component
import { Navbar as HNavbar, NavbarBrand, NavbarContent } from "@heroui/navbar";
import Link from "next/link";
import UserComponent from "@/components/header/user"; // tu componente cliente
import type { User as UserInterface } from "@/utils/interfaces";

export default function Navbar({ user }: { user: UserInterface | null }) {
  return (
    <HNavbar maxWidth="xl" position="static" className="shadow-sm">
      <NavbarBrand>
        <Link href="/inicio" className="font-semibold text-green-700">
          Demo Recursos
        </Link>
      </NavbarBrand>

      <NavbarContent justify="end">
        {user && <UserComponent user={user} />}
      </NavbarContent>
    </HNavbar>
  );
}
