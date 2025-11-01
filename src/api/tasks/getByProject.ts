import { apiClient } from '@/utils/services/FetchServiceFactory';
import { asJson } from '@/utils/helpers/json';
import type { Task } from '@/utils/types/task';
import { routes } from '@/config/routes';

export async function getTasksByProject(orgId: string, projectId: string): Promise<Task[]> {
  const res = await apiClient.GET(routes.tasksByProject(orgId, projectId));
  return asJson<Task[]>(res);
}
