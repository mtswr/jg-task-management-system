import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState, useCallback } from 'react';
import type { Task, Comment } from '@repo/types';
import { tasksService } from '../../services/tasks.service';
import { useAuth } from '../../context/AuthContext';
import { TaskDetailView } from '../../components/tasks/TaskDetailView';
import { toast } from '../../components/ui/toast';

export const Route = createFileRoute('/tasks/$taskId')({
  component: TaskDetailPage,
});

function TaskDetailPage() {
  const { taskId } = Route.useParams();
  const { token, user } = useAuth();
  const [task, setTask] = useState<Task | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadTask = useCallback(async () => {
    if (!token || !taskId) return;

    setIsLoading(true);
    try {
      const taskData = await tasksService.getTask(taskId);
      setTask(taskData);

      const commentsResponse = await tasksService.getComments(taskId, 1, 50);
      setComments(commentsResponse.data);
    } catch (error) {
      toast.error('Failed to load task', {
        description: 'Task not found',
      });
    } finally {
      setIsLoading(false);
    }
  }, [token, taskId]);

  const handleCommentAdded = useCallback((newComment: Comment) => {
    setComments((prev) => [newComment, ...prev]);
  }, []);

  const handleTaskUpdated = useCallback((updatedTask: Task) => {
    setTask(updatedTask);
  }, []);

  useEffect(() => {
    if (token) {
      loadTask();
    }
  }, [token, loadTask]);

  return (
    <TaskDetailView
      task={task}
      comments={comments}
      isLoading={isLoading}
      onCommentAdded={handleCommentAdded}
      onTaskUpdated={handleTaskUpdated}
      currentUserId={user?.id}
    />
  );
}

