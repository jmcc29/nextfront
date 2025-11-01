export interface Project {
  id: string;           // "project:alpha:erp"
  orgCode: string;      // "alpha"
  code: string;         // "erp"
  name: string;
  description: string;
  createdAt: string;
}

export interface CreateProjectDto {
  orgCode: string;
  code: string;
  name: string;
  description: string;
}

export interface UpdateProjectDto {
  name?: string;
  description?: string;
}
