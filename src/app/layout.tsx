import "@/utils/styles/globals.css";
import Navbar from "@/components/header/navbar";
import { getProfile } from "@/api/auth/profile";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getProfile();
  const navItems = [
    { label: "Inicio", href: "/inicio" },
    { label: "Organizaciones", href: "/orgs" },
    { label: "Proyectos", href: "/projects" },
    { label: "Tareas", href: "/tasks" },
  ];
  return (
    <html lang="es">
      <body className="min-h-dvh bg-neutral-50 text-neutral-900">
        <Navbar user={user} items={navItems} />
        <main className="max-w-5xl mx-auto p-4">{children}</main>
      </body>
    </html>
  );
}
