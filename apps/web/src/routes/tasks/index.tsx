import { createFileRoute, useRouter } from '@tanstack/react-router';
import { useEffect, useState, useCallback } from 'react';
import type { Task, TaskPriority } from '@repo/types';
import { useAuth } from '../../context/AuthContext';
import { tasksService } from '../../services/tasks.service';
import { formatDateToISO } from '../../utils';
import { ITEMS_PER_PAGE } from '../../constants';
import { useTaskFilters, useTaskWebSocket, usePagination } from '../../hooks';
import { TaskForm, TaskFilters, TaskList } from '../../components/tasks';
import { Pagination } from '../../components/ui/pagination';
import { toast } from '../../components/ui/toast';
import type { CreateTaskFormValues } from '../../schemas';

export const Route = createFileRoute('/tasks/')({
  component: TasksPage,
});

function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoadingTasks, setIsLoadingTasks] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { token, user } = useAuth();
  const router = useRouter();

  const {
    currentPage,
    totalPages,
    totalItems,
    setTotalItems,
    handlePageChange,
    resetToFirstPage,
  } = usePagination({ itemsPerPage: ITEMS_PER_PAGE });

  const {
    searchQuery,
    setSearchQuery,
    priorityFilter,
    setPriorityFilter,
    statusFilter,
    setStatusFilter,
    filteredTasks,
    hasActiveFilters,
    resetFilters,
  } = useTaskFilters(tasks);

  const loadTasks = useCallback(
    async (page: number) => {
      setIsLoadingTasks(true);
      try {
        const response = await tasksService.getTasks(page, ITEMS_PER_PAGE);
        setTasks(response.data);
        setTotalItems(response.total);
      } catch (error) {
        toast.error('Failed to load tasks', {
          description: 'Please try again later',
        });
      } finally {
        setIsLoadingTasks(false);
      }
    },
    [setTotalItems]
  );

  const handleTaskCreated = useCallback((newTask: Task) => {
    setTasks((prev) => [newTask, ...prev]);
  }, []);

  const handleTaskUpdated = useCallback((updatedTask: Task) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === updatedTask.id ? updatedTask : task))
    );
  }, []);

  useTaskWebSocket({
    userId: user?.id,
    onTaskCreated: handleTaskCreated,
    onTaskUpdated: handleTaskUpdated,
  });

  useEffect(() => {
    if (!token) {
      router.navigate({ to: '/login' });
    }
  }, [token, router]);

  useEffect(() => {
    if (token) {
      loadTasks(currentPage);
    }
  }, [token, currentPage, loadTasks]);

  const handleSubmit = async (data: CreateTaskFormValues) => {
    setIsSubmitting(true);

    try {
      await tasksService.createTask({
        title: data.title,
        description: data.description,
        deadline: formatDateToISO(data.deadline),
        priority: data.priority as TaskPriority,
        assigneeIds: data.assigneeIds,
      });

      toast.success('Task created', {
        description: 'Task will appear shortly via WebSocket',
      });

      if (currentPage === 1) {
        await loadTasks(1);
      } else {
        resetToFirstPage();
      }
    } catch (error) {
      toast.error('Failed to create task', {
        description: 'Please try again',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4">
        <div>
          <h1 className="text-lg font-semibold uppercase tracking-wider text-[var(--color-amber)]">
            ▸ Task Dashboard
          </h1>
          <p className="text-xs text-[var(--color-text-muted)] mt-1">
            {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'}{' '}
            displayed
            {filteredTasks.length !== tasks.length && ` (${tasks.length} total)`}
          </p>
        </div>
      </div>

      <TaskForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">
            Tasks Queue
          </h2>
          <p className="text-xs text-[var(--color-text-muted)]">
            {filteredTasks.length} of {tasks.length} tasks
          </p>
        </div>

        <TaskFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          priorityFilter={priorityFilter}
          onPriorityChange={setPriorityFilter}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={resetFilters}
        />

        <TaskList
          tasks={filteredTasks}
          isLoading={isLoadingTasks}
          totalTasks={tasks.length}
        />

        {!isLoadingTasks && filteredTasks.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            itemsPerPage={ITEMS_PER_PAGE}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </div>
  );
}
