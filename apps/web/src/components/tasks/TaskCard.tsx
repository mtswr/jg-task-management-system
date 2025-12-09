import type { Task } from '@repo/types';
import { Link } from '@tanstack/react-router';
import { Card, CardContent } from '../ui/card';
import { getPriorityColor, getStatusColor, formatStatusText } from '../../utils';

interface TaskCardProps {
  task: Task;
}

export const TaskCard = ({ task }: TaskCardProps) => {
  return (
    <Link
      to="/tasks/$taskId"
      params={{ taskId: task.id }}
      className="block"
    >
      <Card className="hover:border-[var(--color-amber)] transition-colors cursor-pointer">
        <CardContent className="py-3">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-[var(--color-text-primary)] truncate">
                {task.title}
              </h3>
              <p className="text-xs text-[var(--color-text-muted)] mt-1 line-clamp-2">
                {task.description}
              </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span
                className={`px-2 py-0.5 text-[10px] uppercase tracking-wider border ${getPriorityColor(
                  task.priority
                )}`}
              >
                {task.priority}
              </span>
              <span
                className={`px-2 py-0.5 text-[10px] uppercase tracking-wider border ${getStatusColor(
                  task.status
                )}`}
              >
                {formatStatusText(task.status)}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
