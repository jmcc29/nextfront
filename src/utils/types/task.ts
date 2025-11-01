export type TaskStatus = 'pending' | 'in_progress' | 'completed';

export interface Task {
  id: string;           // "task:alpha:erp:42"
  orgCode: string;
  projectCode: string;
  taskNumber: number;
  title: string;
  description?: string;
  assignedTo?: string;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskDto {
  orgCode: string;
  projectCode: string;
  taskNumber: number;
  title: string;
  description?: string;
  assignedTo?: string;
  status: TaskStatus;
}

export interface UpdateTaskDto {
  title?: string;
  description?: string;
  assignedTo?: string;
  status?: TaskStatus;
}
