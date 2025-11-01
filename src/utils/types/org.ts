export interface Org {
  id: string;          // "org:alpha"
  code: string;        // "alpha"
  name: string;
  description: string;
  createdAt: string;   // ISO string desde backend
}

export interface CreateOrgDto {
  code: string;
  name: string;
  description: string;
}

export interface UpdateOrgDto {
  name?: string;
  description?: string;
}
