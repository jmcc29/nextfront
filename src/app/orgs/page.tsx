import PageHeader from "@/components/common/page-header";
import ResourceList from "@/components/common/resource-list";
import EmptyState from "@/components/common/empty-state";
import OrgCreate from "@/components/orgs/create";

import { getOrgs } from "@/api/orgs/getAll"; // tu función de API
import { usePermissions } from "@/utils/context/permissionsContext";
import { requirePermission } from "@/utils/helpers/permissions-srr";
export default async function OrgsPage() {
  await requirePermission("orgs", "list"); 
  const orgs = await getOrgs(); // [{ id, code, name, description }]

  const items = (orgs || []).map((o) => ({
    id: o.id,
    label: o.name,
    sublabel: o.description,
    href: `/orgs/${o.code}`,
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Organizaciones"
        subtitle="Nivel raíz. Desde aquí accedes a Proyectos."
        right={<OrgCreate/>}
      />

      {items.length ? (
        <ResourceList items={items} />
      ) : (
        <EmptyState text="Aún no hay organizaciones." />
      )}
    </div>
  );
}
