import type { Metadata } from "next";
import Link from "next/link";
import "@/utils/styles/globals.css";

export const metadata: Metadata = {
  title: "Plataforma de colaboración",
  description: "Collab spaces, projects & modules demo",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-dvh bg-slate-50 text-slate-900 antialiased">
        <header className="border-b bg-white">
          <div className="mx-auto max-w-7xl px-4 py-3 flex items-center gap-4">
            <Link href="/" className="font-semibold tracking-tight">
              Frontend Prueba
            </Link>
            <nav className="ml-auto flex items-center gap-3 text-sm">
              <Link href="/spaces" className="hover:underline">Spaces</Link>
              <Link href="/tickets" className="hover:underline">Tickets</Link>
              <Link href="/profile" className="hover:underline">Perfil</Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-6">
          {children}
        </main>
        <footer className="mt-10 border-t bg-white">
          <div className="mx-auto max-w-7xl px-4 py-6 text-xs text-slate-500">
            Demo de recursos / scopes • NovaHub
          </div>
        </footer>
      </body>
    </html>
  );
}
