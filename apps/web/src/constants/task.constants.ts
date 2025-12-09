import { TaskPriority, TaskStatus } from '@repo/types';

export const PRIORITY_OPTIONS = [
  { value: TaskPriority.LOW, label: 'Low' },
  { value: TaskPriority.MEDIUM, label: 'Medium' },
  { value: TaskPriority.HIGH, label: 'High' },
  { value: TaskPriority.URGENT, label: 'Urgent' },
] as const;

export const STATUS_OPTIONS = [
  { value: TaskStatus.TODO, label: 'To Do' },
  { value: TaskStatus.IN_PROGRESS, label: 'In Progress' },
  { value: TaskStatus.REVIEW, label: 'Review' },
  { value: TaskStatus.DONE, label: 'Done' },
] as const;

export const ITEMS_PER_PAGE = 10;

export const DEFAULT_FILTERS = {
  searchQuery: '',
  priorityFilter: 'ALL' as const,
  statusFilter: 'ALL' as const,
};
