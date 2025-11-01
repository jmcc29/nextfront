import { apiClient } from '@/utils/services/FetchServiceFactory';
import { asJson } from '@/utils/helpers/json';
import type { Project } from '@/utils/types/project';
import { routes } from '@/config/routes';

export async function getProjectById(id: string): Promise<Project> {
  const res = await apiClient.GET(routes.projectById(id));
  return asJson<Project>(res);
}
