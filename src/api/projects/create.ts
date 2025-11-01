import { apiClient } from '@/utils/services/FetchServiceFactory';
import { asJson } from '@/utils/helpers/json';
import type { Project, CreateProjectDto } from '@/utils/types/project';
import { routes } from '@/config/routes';

export async function createProject(dto: CreateProjectDto): Promise<Project> {
  const res = await apiClient.POST(routes.projects(), dto);
  return asJson<Project>(res);
}
