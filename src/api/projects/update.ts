import { apiClient } from '@/utils/services/FetchServiceFactory';
import { asJson } from '@/utils/helpers/json';
import type { Project, UpdateProjectDto } from '@/utils/types/project';
import { routes } from '@/config/routes';

export async function updateProject(id: string, dto: UpdateProjectDto): Promise<Project> {
  const res = await apiClient.PATCH(routes.projectById(id), dto);
  return asJson<Project>(res);
}
