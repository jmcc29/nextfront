import { apiClient } from '@/utils/services/FetchServiceFactory';
import { asJson } from '@/utils/helpers/json';
import type { Org, CreateOrgDto } from '@/utils/types/org';
import { routes } from '@/config/routes';

export async function createOrg(dto: CreateOrgDto): Promise<Org> {
  const res = await apiClient.POST(routes.orgs(), dto);
  return asJson<Org>(res);
}
