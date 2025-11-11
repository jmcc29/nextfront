import { requirePermission } from "@/utils/helpers/permissions-srr";
import { redirect } from "next/navigation";

export default async function OrgSummaryPage({
  params,
}: {
  params: Promise<{ orgId: string }>;
}) {
  await requirePermission("orgs", "view-single");
  const { orgId } = await params;
  redirect(`/orgs/${orgId}/projects`);
}
