import PageHeader from "@/components/common/page-header";
import ResourceGrid from "@/components/common/resource-grid";

export default function InicioPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Recursos disponibles"
        subtitle="Recuerda: Proyectos dependen de una Organización, y Tareas dependen de un Proyecto."
      />

      <ResourceGrid
        items={[
          {
            title: "Organizaciones",
            description: "Nivel raíz. Administra organizaciones y, desde ahí, sus proyectos.",
            href: "/orgs",
            ctaLabel: "Ir",
          },
          {
            title: "Proyectos",
            description: "Dependen de una organización. Entra por una Organización para verlos.",
            disabled: true,
          },
          {
            title: "Tareas",
            description: "Asociadas a un proyecto. Entra por un Proyecto para verlas.",
            disabled: true,
          },
        ]}
      />
    </div>
  );
}
