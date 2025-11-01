export const routes = {
  orgs: () => `/orgs`,
  orgById: (id: string) => `/orgs/${encodeURIComponent(id)}`,

  projects: (orgId?: string) => orgId ? `/projects?orgId=${encodeURIComponent(orgId)}` : `/projects`,
  projectById: (id: string) => `/projects/${encodeURIComponent(id)}`,
  projectsByOrg: (orgId: string) => `/orgs/${encodeURIComponent(orgId)}/projects`,

  tasks: (p?: { orgId?: string; projectId?: string }) =>
    p?.orgId || p?.projectId
      ? `/tasks?${[
          p.orgId ? `orgId=${encodeURIComponent(p.orgId)}` : '',
          p.projectId ? `projectId=${encodeURIComponent(p.projectId)}` : '',
        ].filter(Boolean).join('&')}`
      : `/tasks`,
  taskById: (id: string) => `/tasks/${encodeURIComponent(id)}`,
  tasksByProject: (orgId: string, projectId: string) =>
    `/orgs/${encodeURIComponent(orgId)}/projects/${encodeURIComponent(projectId)}/tasks`,
};
