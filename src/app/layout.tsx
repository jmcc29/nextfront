import "@/utils/styles/globals.css";
import Navbar from "@/components/header/navbar";
import SideMenu from "@/components/common/side-menu";
import { getProfile } from "@/api/auth/profile";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getProfile();

  // Ítems raíz (recuerda que Project/Task dependen de Org)
  const menuItems = [
    { label: "Inicio", href: "/inicio" },
    { label: "Organizaciones", href: "/orgs" },
  ];

  return (
    <html lang="es">
      <body className="min-h-dvh bg-neutral-50 text-neutral-900 flex flex-col">
        <Navbar user={user} />

        <div className="flex flex-1 w-full max-w-7xl mx-auto gap-4 p-4">
          {/* Menú lateral (vertical) */}
          <SideMenu items={menuItems} />

          {/* Contenido de páginas */}
          <main className="flex-1 min-w-0">{children}</main>
        </div>
      </body>
    </html>
  );
}
