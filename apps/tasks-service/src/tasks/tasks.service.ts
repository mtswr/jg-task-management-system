import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task, TaskStatus } from './entities/task.entity';
import { Comment } from './entities/comment.entity';
import { TaskHistory } from './entities/task-history.entity';
import { ClientProxy } from '@nestjs/microservices';
import { CreateTaskDto } from './dto/create-task.dto';

@Injectable()
export class TasksService {
    constructor(
        @InjectRepository(Task)
        private tasksRepository: Repository<Task>,
        @InjectRepository(Comment)
        private commentsRepository: Repository<Comment>,
        @InjectRepository(TaskHistory)
        private historyRepository: Repository<TaskHistory>,
        @Inject('NOTIFICATIONS_SERVICE') private client: ClientProxy,
    ) { }

    async create(createTaskDto: CreateTaskDto): Promise<Task> {
        try {
            console.log('Creating task with DTO:', createTaskDto);

            const task = this.tasksRepository.create(createTaskDto);
            console.log('Task entity created:', task);

            const savedTask = await this.tasksRepository.save(task);
            console.log('Task saved to DB:', savedTask.id);

            // Audit Log - store only essential fields
            await this.historyRepository.save({
                taskId: savedTask.id,
                action: 'CREATED',
                changes: {
                    title: savedTask.title,
                    description: savedTask.description,
                    priority: savedTask.priority,
                    status: savedTask.status,
                    deadline: savedTask.deadline
                },
                userId: 'system', // TODO: Get user ID
            });
            console.log('History saved');

            this.client.emit('task.created', savedTask);
            console.log('Event emitted');

            return savedTask;
        } catch (error) {
            console.error('Error creating task:', error);
            console.error('Error stack:', error.stack);
            console.error('Error message:', error.message);
            throw error;
        }
    }

    async findAll(page: number, size: number) {
        const [tasks, total] = await this.tasksRepository.findAndCount({
            skip: (page - 1) * size,
            take: size,
            order: { createdAt: 'DESC' },
        });
        return { data: tasks, total, page, size };
    }

    async findOne(id: string) {
        return this.tasksRepository.findOne({ where: { id }, relations: ['comments'] });
    }

    async update(id: string, updateTaskDto: any) {
        await this.tasksRepository.update(id, updateTaskDto);
        const updatedTask = await this.findOne(id);

        await this.historyRepository.save({
            taskId: id,
            action: 'UPDATED',
            changes: updateTaskDto,
            userId: 'system', // TODO: Get actual user ID
        });

        this.client.emit('task.updated', updatedTask);
        return updatedTask;
    }

    async remove(id: string) {
        const task = await this.findOne(id);
        if (task) {
            await this.tasksRepository.remove(task);
            return { deleted: true };
        }
        return { deleted: false };
    }

    async createComment(taskId: string, createCommentDto: any) {
        const comment = this.commentsRepository.create({
            ...createCommentDto,
            taskId,
        });
        const savedComment = await this.commentsRepository.save(comment);

        await this.historyRepository.save({
            taskId,
            action: 'COMMENT_ADDED',
            changes: savedComment,
            userId: createCommentDto.userId || 'system',
        });

        // Fetch task to get details for notification if needed, or just send comment
        const task = await this.findOne(taskId);
        this.client.emit('comment.created', { comment: savedComment, task });

        return savedComment;
    }

    async findAllComments(taskId: string, page: number, size: number) {
        const [comments, total] = await this.commentsRepository.findAndCount({
            where: { taskId },
            skip: (page - 1) * size,
            take: size,
            order: { createdAt: 'DESC' },
        });
        return { data: comments, total, page, size };
    }
}
