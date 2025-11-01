import { apiClient } from '@/utils/services/FetchServiceFactory';
import { routes } from '@/config/routes';

export async function deleteProject(id: string): Promise<void> {
  await apiClient.DELETE(routes.projectById(id));
}
