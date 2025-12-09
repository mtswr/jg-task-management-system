import type { Task } from '@repo/types';
import { Card, CardContent } from '../ui/card';
import { SkeletonList } from '../ui/skeleton';
import { TaskCard } from './TaskCard';

interface TaskListProps {
  tasks: Task[];
  isLoading: boolean;
  totalTasks: number;
}

export const TaskList = ({ tasks, isLoading, totalTasks }: TaskListProps) => {
  if (isLoading) {
    return <SkeletonList count={3} />;
  }

  if (tasks.length === 0) {
    return (
      <Card>
        <CardContent className="py-8 text-center">
          <p className="text-[var(--color-text-muted)]">
            {totalTasks === 0
              ? 'No tasks in queue. Create one above.'
              : 'No tasks match your filters.'}
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-2">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
};
