import { apiClient } from '@/utils/services/FetchServiceFactory';
import { asJson } from '@/utils/helpers/json';
import type { Project } from '@/utils/types/project';
import { routes } from '@/config/routes';

export async function getProjects(orgId?: string): Promise<Project[]> {
  const res = await apiClient.GET(routes.projects(orgId));
  return asJson<Project[]>(res);
}
