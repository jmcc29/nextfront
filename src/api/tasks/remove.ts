import { apiClient } from '@/utils/services/FetchServiceFactory';
import { routes } from '@/config/routes';

export async function deleteTask(id: string): Promise<void> {
  await apiClient.DELETE(routes.taskById(id));
}
