import type { TaskPriority, TaskStatus } from '@repo/types';

export const priorityColors: Record<TaskPriority, string> = {
  URGENT: 'bg-[var(--color-priority-critical)]/20 text-[var(--color-priority-critical)] border-[var(--color-priority-critical)]',
  HIGH: 'bg-[var(--color-priority-high)]/20 text-[var(--color-priority-high)] border-[var(--color-priority-high)]',
  MEDIUM: 'bg-[var(--color-priority-medium)]/20 text-[var(--color-priority-medium)] border-[var(--color-priority-medium)]',
  LOW: 'bg-[var(--color-priority-low)]/20 text-[var(--color-priority-low)] border-[var(--color-priority-low)]',
};

export const statusColors: Record<TaskStatus, string> = {
  TODO: 'bg-[var(--color-status-todo)]/20 text-[var(--color-status-todo)] border-[var(--color-status-todo)]',
  IN_PROGRESS: 'bg-[var(--color-status-in-progress)]/20 text-[var(--color-status-in-progress)] border-[var(--color-status-in-progress)]',
  REVIEW: 'bg-[var(--color-status-in-progress)]/20 text-[var(--color-status-in-progress)] border-[var(--color-status-in-progress)]',
  DONE: 'bg-[var(--color-status-done)]/20 text-[var(--color-status-done)] border-[var(--color-status-done)]',
};

export const getPriorityColor = (priority: TaskPriority): string => {
  return priorityColors[priority] || priorityColors.MEDIUM;
};

export const getStatusColor = (status: TaskStatus): string => {
  return statusColors[status] || statusColors.TODO;
};

export const formatStatusText = (status: TaskStatus): string => {
  return status.replace('_', ' ');
};
