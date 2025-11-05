import { apiClient } from '@/utils/services/FetchServiceFactory';
import { asJson } from '@/utils/helpers/json';
import type { Org, UpdateOrgDto } from '@/utils/types/org';
import { routes } from '@/config/routes';

export async function updateOrg(id: string, dto: UpdateOrgDto): Promise<Org> {
  const res = await apiClient.PATCH(routes.orgById(id), dto);
  return asJson<Org>(res);
}
