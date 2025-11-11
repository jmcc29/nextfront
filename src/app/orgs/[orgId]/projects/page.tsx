import PageHeader from "@/components/common/page-header";
import ResourceList from "@/components/common/resource-list";
import EmptyState from "@/components/common/empty-state";
import ProjectCreate from "@/components/projects/create";

import { getProjectsByOrg } from "@/api/projects/getByOrg"; //IMPORTANTE Función de API
import { Can } from "@/components/common/can";
import { requirePermission } from "@/utils/helpers/permissions-srr";

export default async function OrgProjectsPage({
  params,
}: {
  params: Promise<{ orgId: string }>;
}) {
  await requirePermission("projects", "list");
  const { orgId } = await params;

  const projects = await getProjectsByOrg(orgId);

  const items = (projects || []).map((p) => ({
    id: p.id,
    label: p.name,
    sublabel: p.description,
    href: `/orgs/${p.orgCode}/projects/${p.code}`,
  }));

  return (
    <div className="space-y-4">
      <PageHeader
        title="Proyectos"
        subtitle="Todos los proyectos de esta organización."
        right={
          <Can rsname="projects" scope="create">
            <ProjectCreate orgId={orgId} />
          </Can>
        }
      />

      {items.length ? <ResourceList items={items} /> : <EmptyState text="Aún no hay proyectos." />}
    </div>
  );
}
