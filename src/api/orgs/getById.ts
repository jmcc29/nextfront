import { apiClient } from '../../utils/services/FetchServiceFactory';
import { asJson } from '../../utils/helpers/json';
import type { Org } from '@/utils/types/org';
import { routes } from '@/config/routes';

export async function getOrgById(id: string): Promise<Org> {
  const res = await apiClient.GET(routes.orgById(id));
  return asJson<Org>(res);
}
