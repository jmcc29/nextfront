import { notFound } from "next/navigation";
import PageHeader from "@/components/common/page-header";
import EmptyState from "@/components/common/empty-state";
import TaskActions from "@/components/tasks/actions";

import { getTaskById } from "@/api/tasks/getById";
import { requirePermission } from "@/utils/helpers/permissions-srr";

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    in_progress: "bg-blue-100 text-blue-800",
    completed: "bg-green-100 text-green-800",
  };
  const klass = map[status] || "bg-neutral-100 text-neutral-700";
  return <span className={`px-2 py-0.5 rounded text-xs font-medium ${klass}`}>{status}</span>;
}

export default async function TaskDetailPage({
  params,
}: {
  params: Promise<{ orgId: string; projectId: string; taskId: string }>;
}) {
  await requirePermission("tasks", "view-single");
  
  const { orgId, projectId, taskId } = await params;

  const task = await getTaskById(`task:${orgId}:${projectId}:${taskId}`);
  if (!task) notFound();

  return (
    <div className="space-y-6">
      <PageHeader
        title={`#${task.taskNumber} ${task.title}`}
        subtitle={`Org: ${task.orgCode} · Proy: ${task.projectCode}`}
        right={
          <TaskActions
            orgId={orgId}
            projectId={projectId}
            taskId={taskId}
            initial={{
              taskNumber: task.taskNumber,
              title: task.title,
              description: task.description,
              assignedTo: task.assignedTo,
              status: task.status,
            }}
          />
        }
      />

      <section className="space-y-3 p-4 rounded-md border bg-white">
        <div className="text-sm">
          <div className="mb-2">
            <span className="font-medium">Estado: </span>
            <StatusBadge status={task.status} />
          </div>

          {task.assignedTo && (
            <div className="mb-2">
              <span className="font-medium">Asignado a: </span>
              <span>{task.assignedTo}</span>
            </div>
          )}

          {task.description ? (
            <div>
              <div className="font-medium mb-1">Descripción</div>
              <p className="text-neutral-700">{task.description}</p>
            </div>
          ) : (
            <EmptyState text="Sin descripción." />
          )}
        </div>
      </section>
    </div>
  );
}
