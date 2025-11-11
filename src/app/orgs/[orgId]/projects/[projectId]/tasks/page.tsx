import PageHeader from "@/components/common/page-header";
import ResourceList from "@/components/common/resource-list";
import EmptyState from "@/components/common/empty-state";
import TaskCreate from "@/components/tasks/create";

import { getTasksByProject } from "@/api/tasks/getByProject"; //IMPORTANTE Función de API
import { requirePermission } from "@/utils/helpers/permissions-srr";

export default async function ProjectTasksPage({
  params,
}: {
  params: Promise<{ orgId: string; projectId: string }>;
}) {
  await requirePermission("tasks", "list");
  
  const { orgId, projectId } = await params;

  const tasks = await getTasksByProject(orgId, projectId);

  const items = (tasks || []).map((t) => ({
    id: t.id,
    label: `#${t.taskNumber} ${t.title}`,
    sublabel:
      `Estado: ${t.status}` + (t.assignedTo ? ` · Asignado a: ${t.assignedTo}` : ""),
    href: `/orgs/${t.orgCode}/projects/${t.projectCode}/tasks/${t.taskNumber}`,
  }));

  return (
    <div className="space-y-4">
      <PageHeader
        title="Tareas"
        subtitle="Todas las tareas de este proyecto."
        right={<TaskCreate orgId={orgId} projectId={projectId} />}
      />

      {items.length ? <ResourceList items={items} /> : <EmptyState text="Aún no hay tareas." />}
    </div>
  );
}
