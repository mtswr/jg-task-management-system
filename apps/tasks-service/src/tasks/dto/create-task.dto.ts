import { CreateTaskRequest, TaskPriority } from '@repo/types';
import { IsEnum, IsISO8601, IsNotEmpty, IsString, IsOptional } from 'class-validator';

export class CreateTaskDto implements CreateTaskRequest {
    @IsNotEmpty()
    @IsString()
    title: string;

    @IsNotEmpty()
    @IsString()
    description: string;

    @IsNotEmpty()
    @IsISO8601()
    deadline: string;

    @IsNotEmpty()
    @IsEnum(TaskPriority)
    priority: TaskPriority;

    @IsOptional()
    @IsString({ each: true })
    assigneeIds?: string[];
}
