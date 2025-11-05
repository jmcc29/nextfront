import PageHeader from "@/components/common/page-header";
import Link from "next/link";
import OrgActions from "@/components/orgs/actions";

import { getOrgById } from "@/api/orgs/getById"; //IMPORTANTE función de API

export default async function OrgLayout({
  params,
  children,
}: {
  params: Promise<{ orgId: string }>;
  children: React.ReactNode;
}) {
  const { orgId } = await params;
  const org = await getOrgById(`org:${orgId}`);

  return (
    <div className="space-y-6">
      <PageHeader
        title={org.name}
        subtitle={org.description}
        right={
          <OrgActions
            orgId={orgId}
            initial={{
              code: org.code,
              name: org.name,
              description: org.description,
            }}
          />
        }
      />
      {/* Tabs simples (server) */}
      <nav className="flex items-center gap-4 text-sm">
        <Link
          href={`/orgs/${orgId}/projects`}
          className="underline-offset-4 hover:underline"
        >
          Proyectos
        </Link>
      </nav>
      {children}
    </div>
  );
}
