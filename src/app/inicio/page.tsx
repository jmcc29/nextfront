import Link from "next/link";

const cards = [
  {
    title: "Spaces",
    href: "/spaces",
    desc: "Conjunto de equipos (space:{id}). Administra miembros y proyectos.",
    scopesHint: ["space:view", "space:create-project", "space:manage-members"],
  },
  {
    title: "Projects",
    href: "/spaces/orion/projects", // navegación de ejemplo hacia un space concreto
    desc: "Proyectos dentro de un Space (project:{id}).",
    scopesHint: ["project:view", "project:update", "project:manage-members"],
  },
  {
    title: "Tickets",
    href: "/tickets",
    desc: "Recurso transversal (ticket:{id}) independiente de Spaces/Projects.",
    scopesHint: ["ticket:view", "ticket:create", "ticket:assign"],
  },
  {
    title: "Perfil",
    href: "/profile",
    desc: "Mira tus grupos y permisos efectivos (útil para depurar).",
    scopesHint: ["— solo lectura local —"],
  },
];

export default function HomePage() {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-600">
          Bienvenido a <span className="font-medium">Frontend Prueba</span>. Usa estas tarjetas para navegar por los
          recursos y luego conectar permisos (Keycloak) por Space → Project → Módulos.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <Link
            key={c.title}
            href={c.href}
            className="group rounded-lg border bg-white p-4 shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium">{c.title}</h2>
              <span className="text-xs text-slate-400 group-hover:text-slate-500">
                &rarr;
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-600">{c.desc}</p>
            <div className="mt-3 flex flex-wrap gap-1">
              {c.scopesHint.map((s) => (
                <span
                  key={s}
                  className="rounded border bg-slate-50 px-2 py-0.5 text-[10px] tracking-wide text-slate-600"
                  title="Scope sugerido para este recurso"
                >
                  {s}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>

      {/* Indicadores de ejemplo para explicar el modelo */}
      <div className="rounded-lg border bg-white p-4 text-sm text-slate-700">
        <h3 className="mb-2 font-semibold">Notas rápidas</h3>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <span className="font-medium">Sin herencia automática:</span> tener <code>space:view</code> no implica{" "}
            <code>project:view</code>.
          </li>
          <li>
            <span className="font-medium">Implicación ascendente:</span> si puedes <code>page:update</code> (módulo), debes
            poder al menos <code>project:view</code> y <code>space:view</code> para contexto.
          </li>
          <li>
            <span className="font-medium">Tickets</span> son transversales: no dependen de Space/Project.
          </li>
        </ul>
      </div>
    </section>
  );
}
