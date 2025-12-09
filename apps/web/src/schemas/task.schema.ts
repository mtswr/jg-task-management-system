import { z } from 'zod';

export const createTaskSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required')
    .max(100, 'Title is too long'),
  description: z
    .string()
    .min(1, 'Description is required')
    .max(500, 'Description is too long'),
  deadline: z
    .string()
    .min(1, 'Deadline is required'),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']),
  assigneeIds: z.array(z.string()).optional(),
});

export type CreateTaskFormValues = z.infer<typeof createTaskSchema>;

export const createCommentSchema = z.object({
  content: z
    .string()
    .min(1, 'Comment is required')
    .max(1000, 'Comment is too long'),
});

export type CreateCommentFormValues = z.infer<typeof createCommentSchema>;
