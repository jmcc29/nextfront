import { apiClient } from '@/utils/services/FetchServiceFactory';
import { asJson } from '@/utils/helpers/json';
import type { Task } from '@/utils/types/task';
import { routes } from '@/config/routes';

export async function getTasks(params?: { orgId?: string; projectId?: string }): Promise<Task[]> {
  const res = await apiClient.GET(routes.tasks(params));
  return asJson<Task[]>(res);
}
