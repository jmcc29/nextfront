import { apiClient } from '@/utils/services/FetchServiceFactory';
import { routes } from '@/config/routes';

export async function deleteOrg(id: string): Promise<void> {
  await apiClient.DELETE(routes.orgById(id));
}
