import { useState, useCallback } from 'react';
import type { Task, Comment } from '@repo/types';
import { TaskStatus } from '@repo/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Textarea } from '../ui/textarea';
import { Avatar, AvatarFallback } from '../ui/avatar';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from '../ui/form';
import { Skeleton } from '../ui/skeleton';
import { tasksService } from '../../services/tasks.service';
import { createCommentSchema, type CreateCommentFormValues } from '../../schemas';
import { getPriorityColor, getStatusColor, formatStatusText, formatDateToReadable } from '../../utils';
import { useUsers } from '../../hooks';
import { toast } from '../ui/toast';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

interface TaskDetailViewProps {
    task: Task | null;
    comments: Comment[];
    isLoading: boolean;
    onCommentAdded: (comment: Comment) => void;
    onTaskUpdated: (task: Task) => void;
    currentUserId?: string;
    isModal?: boolean;
}

export const TaskDetailView = ({
    task,
    comments,
    isLoading,
    onCommentAdded,
    onTaskUpdated,
    currentUserId,
    isModal = false,
}: TaskDetailViewProps) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();
    const { users } = useUsers();

    const form = useForm<CreateCommentFormValues>({
        resolver: zodResolver(createCommentSchema),
        defaultValues: {
            content: '',
        },
    });

    const getAssigneeNames = (ids?: string[]) => {
        if (!ids || ids.length === 0) return 'Unassigned';
        return ids.map(id => users.find(u => u.id === id)?.username || 'Unknown').join(', ');
    };

    const handleSubmit = useCallback(async (data: CreateCommentFormValues) => {
        if (!task) return;

        setIsSubmitting(true);
        try {
            const newComment = await tasksService.createComment(task.id, data);
            onCommentAdded(newComment);
            form.reset();
            toast.success('Comment added', {
                description: 'Your comment has been posted',
            });
        } catch (error) {
            toast.error('Failed to add comment', {
                description: 'Please try again',
            });
        } finally {
            setIsSubmitting(false);
        }
    }, [task, onCommentAdded, form]);

    const handleStatusChange = useCallback(async (newStatus: TaskStatus) => {
        if (!task) return;

        try {
            const updatedTask = await tasksService.updateTask(task.id, { status: newStatus });
            onTaskUpdated(updatedTask);
            toast.success('Status updated', {
                description: `Task status changed to ${formatStatusText(newStatus)}`,
            });
        } catch (error) {
            toast.error('Failed to update status', {
                description: 'Please try again',
            });
        }
    }, [task, onTaskUpdated]);

    const getInitials = (id: string) => {
        return id.slice(0, 2).toUpperCase();
    };

    if (isLoading) {
        return (
            <div className="space-y-4">
                {!isModal && (
                    <div className="flex items-center gap-2 mb-4">
                        <Skeleton className="h-4 w-16" />
                    </div>
                )}
                <Card>
                    <CardHeader>
                        <Skeleton className="h-6 w-48" />
                        <Skeleton className="h-4 w-32 mt-2" />
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Skeleton className="h-24 w-full" />
                        <Skeleton className="h-32 w-full" />
                    </CardContent>
                </Card>
            </div>
        );
    }

    if (!task) {
        return (
            <div className="flex flex-col items-center justify-center p-8 text-center bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg">
                <p className="text-[var(--color-text-muted)]">Task not found</p>
                <Button variant="link" onClick={() => navigate({ to: '/tasks' })}>
                    Return to Dashboard
                </Button>
            </div>
        );
    }



    return (
        <div>
            {!isModal && (
                <Button
                    variant="ghost"
                    size="sm"
                    className="gap-2 px-0 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
                    onClick={() => navigate({ to: '/tasks' })}
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Dashboard
                </Button>
            )}

            <Card className="border-[var(--color-border)] bg-[var(--color-surface)]">
                <CardHeader>
                    <div className="flex items-start justify-between">
                        <div className="space-y-1">
                            <CardTitle className="text-xl uppercase tracking-wider text-[var(--color-amber)]">
                                {task.title}
                            </CardTitle>
                            <CardDescription className="flex items-center gap-2">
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
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>

                <CardContent className="space-y-8">
                    <div className="space-y-2">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">
                            Description
                        </h3>
                        <p className="text-sm text-[var(--color-text-primary)] whitespace-pre-wrap leading-relaxed">
                            {task.description}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-4 bg-[var(--color-background)] rounded-lg border border-[var(--color-border)]/50">
                        <div className="space-y-1">
                            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">
                                Deadline
                            </h3>
                            <p className="text-sm font-medium text-[var(--color-text-primary)]">
                                {formatDateToReadable(task.deadline)}
                            </p>
                        </div>
                        <div className="space-y-1">
                            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">
                                Created
                            </h3>
                            <p className="text-sm font-medium text-[var(--color-text-primary)]">
                                {formatDateToReadable(task.createdAt)}
                            </p>
                        </div>
                        <div className="space-y-1">
                            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">
                                Assignees
                            </h3>
                            <p className="text-sm font-medium text-[var(--color-text-primary)]">
                                {getAssigneeNames(task.assigneeIds)}
                            </p>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">
                            Change Status
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {[
                                TaskStatus.TODO,
                                TaskStatus.IN_PROGRESS,
                                TaskStatus.REVIEW,
                                TaskStatus.DONE,
                            ].map((status) => (
                                <Button
                                    key={status}
                                    variant={task.status === status ? 'default' : 'outline'}
                                    size="sm"
                                    onClick={() => handleStatusChange(status)}
                                    className={`text-[10px] h-8 ${task.status === status ? 'font-bold' : ''}`}
                                >
                                    {formatStatusText(status)}
                                </Button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-6 border-t border-[var(--color-border)] pt-8">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-primary)] flex items-center gap-2">
                            Comments
                            <span className="px-2 py-0.5 rounded-full bg-[var(--color-border)] text-[var(--color-text-secondary)] text-[10px]">
                                {comments.length}
                            </span>
                        </h3>

                        <div className="flex gap-4">
                            <Avatar className="h-8 w-8">
                                <AvatarFallback className="text-[10px] bg-[var(--color-amber)] text-black">
                                    ME
                                </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <Form {...form}>
                                    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-3">
                                        <FormField
                                            control={form.control}
                                            name="content"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormControl>
                                                        <Textarea
                                                            placeholder="Write a comment..."
                                                            disabled={isSubmitting}
                                                            rows={2}
                                                            className="min-h-[80px] resize-none"
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <div className="flex justify-end">
                                            <Button type="submit" disabled={isSubmitting} size="sm">
                                                {isSubmitting ? 'Posting...' : 'Post Comment'}
                                            </Button>
                                        </div>
                                    </form>
                                </Form>
                            </div>
                        </div>

                        <div className="space-y-4 pl-12">
                            {comments.length === 0 ? (
                                <p className="text-sm text-[var(--color-text-muted)] py-4 italic">
                                    No comments yet.
                                </p>
                            ) : (
                                comments.map((comment) => (
                                    <div key={comment.id} className="flex gap-4 group">
                                        <Avatar className="h-8 w-8 mt-1 border border-[var(--color-border)]">
                                            <AvatarFallback className="text-[10px] text-[var(--color-text-secondary)]">
                                                {getInitials(comment.userId)}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1 space-y-1">
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-semibold text-[var(--color-text-primary)]">
                                                    {comment.userId === currentUserId ? 'You' : `User ${comment.userId.slice(0, 8)}`}
                                                </span>
                                                <span className="text-[10px] text-[var(--color-text-muted)]">
                                                    {formatDateToReadable(comment.createdAt)}
                                                </span>
                                            </div>
                                            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed bg-[var(--color-background)] p-3 rounded-lg border border-[var(--color-border)]/50">
                                                {comment.content}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};
