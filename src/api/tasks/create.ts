import { apiClient } from '@/utils/services/FetchServiceFactory';
import { asJson } from '@/utils/helpers/json';
import type { Task, CreateTaskDto } from '@/utils/types/task';
import { routes } from '@/config/routes';

export async function createTask(dto: CreateTaskDto): Promise<Task> {
  const res = await apiClient.POST(routes.tasks(), dto);
  return asJson<Task>(res);
}
