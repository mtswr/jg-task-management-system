import type { TaskPriority, TaskStatus } from '@repo/types';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { PRIORITY_OPTIONS, STATUS_OPTIONS } from '../../constants';

interface TaskFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  priorityFilter: TaskPriority | 'ALL';
  onPriorityChange: (value: TaskPriority | 'ALL') => void;
  statusFilter: TaskStatus | 'ALL';
  onStatusChange: (value: TaskStatus | 'ALL') => void;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}

export const TaskFilters = ({
  searchQuery,
  onSearchChange,
  priorityFilter,
  onPriorityChange,
  statusFilter,
  onStatusChange,
  hasActiveFilters,
  onResetFilters,
}: TaskFiltersProps) => {
  return (
    <Card>
      <CardContent className="py-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <Input
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full"
            />
          </div>

          <Select
            value={priorityFilter}
            onValueChange={(value) => onPriorityChange(value as TaskPriority | 'ALL')}
          >
            <SelectTrigger>
              <SelectValue placeholder="Filter by priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Priorities</SelectItem>
              {PRIORITY_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={statusFilter}
            onValueChange={(value) => onStatusChange(value as TaskStatus | 'ALL')}
          >
            <SelectTrigger>
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Statuses</SelectItem>
              {STATUS_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {hasActiveFilters && (
          <div className="mt-3 flex items-center justify-between">
            <p className="text-xs text-[var(--color-text-muted)]">
              Filters active
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={onResetFilters}
              className="h-7 text-xs"
            >
              Reset Filters
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
