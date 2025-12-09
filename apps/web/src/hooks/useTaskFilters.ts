import { useState, useMemo } from 'react';
import type { Task, TaskPriority, TaskStatus } from '@repo/types';
import { DEFAULT_FILTERS } from '../constants';

export const useTaskFilters = (tasks: Task[]) => {
  const [searchQuery, setSearchQuery] = useState(DEFAULT_FILTERS.searchQuery);
  const [priorityFilter, setPriorityFilter] = useState<TaskPriority | 'ALL'>(
    DEFAULT_FILTERS.priorityFilter
  );
  const [statusFilter, setStatusFilter] = useState<TaskStatus | 'ALL'>(
    DEFAULT_FILTERS.statusFilter
  );

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        searchQuery === '' ||
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesPriority =
        priorityFilter === 'ALL' || task.priority === priorityFilter;
      const matchesStatus =
        statusFilter === 'ALL' || task.status === statusFilter;

      return matchesSearch && matchesPriority && matchesStatus;
    });
  }, [tasks, searchQuery, priorityFilter, statusFilter]);


  const hasActiveFilters =
    searchQuery !== '' ||
    priorityFilter !== 'ALL' ||
    statusFilter !== 'ALL';

  const resetFilters = () => {
    setSearchQuery(DEFAULT_FILTERS.searchQuery);
    setPriorityFilter(DEFAULT_FILTERS.priorityFilter);
    setStatusFilter(DEFAULT_FILTERS.statusFilter);
  };

  return {
    searchQuery,
    setSearchQuery,
    priorityFilter,
    setPriorityFilter,
    statusFilter,
    setStatusFilter,
    filteredTasks,
    hasActiveFilters,
    resetFilters,
  };
};
