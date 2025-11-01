import { apiClient } from '@/utils/services/FetchServiceFactory';
import { asJson } from '@/utils/helpers/json';
import type { Task, UpdateTaskDto } from '@/utils/types/task';
import { routes } from '@/config/routes';

export async function updateTask(id: string, dto: UpdateTaskDto): Promise<Task> {
  const res = await apiClient.PATCH // <- si no tienes PATCH, usa PUT
    ? await (apiClient as any).PATCH(routes.taskById(id), dto) // si implementas PATCH
    : await apiClient.PUT(routes.taskById(id), dto);           // fallback a PUT
  return asJson<Task>(res);
}
