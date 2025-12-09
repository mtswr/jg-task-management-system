import type { Task, Comment } from '@repo/types';
import {
  Dialog,
  DialogContent,
} from '../ui/dialog';
import { TaskDetailView } from './TaskDetailView';

interface TaskDetailModalProps {
  task: Task | null;
  comments: Comment[];
  isLoading: boolean;
  isOpen: boolean;
  onClose: () => void;
  onCommentAdded: (comment: Comment) => void;
  onTaskUpdated: (task: Task) => void;
  currentUserId?: string;
}

export const TaskDetailModal = ({
  task,
  comments,
  isLoading,
  isOpen,
  onClose,
  onCommentAdded,
  onTaskUpdated,
  currentUserId,
}: TaskDetailModalProps) => {

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-[var(--color-surface)] border-[var(--color-border)] p-0">
        <div className="p-6">
          <TaskDetailView
            task={task}
            comments={comments}
            isLoading={isLoading}
            onCommentAdded={onCommentAdded}
            onTaskUpdated={onTaskUpdated}
            currentUserId={currentUserId}
            isModal={true}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

