import PageHeader from "@/components/common/page-header";
import Link from "next/link";
import ProjectActions from "@/components/projects/actions";

import { getProjectById } from "@/api/projects/getById"; //IMPORTANTE Función de API

export default async function ProjectLayout({
  params,
  children,
}: {
  params: Promise<{ orgId: string; projectId: string }>;
  children: React.ReactNode;
}) {
  const { orgId, projectId } = await params; // Next 15
  const project = await getProjectById(`project:${orgId}:${projectId}`);

  return (
    <div className="space-y-6">
      <PageHeader
        title={project.name}
        subtitle={project.description}
        right={
          <ProjectActions
            orgId={orgId}
            projectId={projectId}
            initial={{
              code: project.code,
              name: project.name,
              description: project.description,
            }}
          />
        }
      />
      {/* Tabs simples */}
      <nav className="flex items-center gap-4 text-sm">
        <Link
          href={`/orgs/${orgId}/projects/${projectId}/tasks`}
          className="underline-offset-4 hover:underline"
        >
          Tareas
        </Link>
      </nav>

      {children}
    </div>
  );
}
