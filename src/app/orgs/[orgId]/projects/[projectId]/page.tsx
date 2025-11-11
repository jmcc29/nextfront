import { requirePermission } from "@/utils/helpers/permissions-srr";
import { redirect } from "next/navigation";

export default async function ProjectSummaryPage({
  params,
}: {
  params: Promise<{ orgId: string; projectId: string }>;
}) {
  await requirePermission("projects", "view-single");
  const { orgId, projectId } = await params;
  redirect(`/orgs/${orgId}/projects/${projectId}/tasks`);
}
