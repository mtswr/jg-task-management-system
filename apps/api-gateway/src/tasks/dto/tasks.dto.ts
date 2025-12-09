import { CreateCommentRequest, CreateTaskRequest, TaskPriority, UpdateTaskRequest, TaskStatus } from '@repo/types';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsISO8601, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateTaskDto implements CreateTaskRequest {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    title: string;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    description: string;

    @ApiProperty()
    @IsISO8601()
    @IsNotEmpty()
    deadline: string;

    @ApiProperty({ enum: TaskPriority })
    @IsEnum(TaskPriority)
    @IsNotEmpty()
    priority: TaskPriority;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString({ each: true })
    assigneeIds?: string[];
}

export class UpdateTaskDto implements UpdateTaskRequest {
    @ApiPropertyOptional()
    @IsString()
    @IsOptional()
    title?: string;

    @ApiPropertyOptional()
    @IsString()
    @IsOptional()
    description?: string;

    @ApiPropertyOptional()
    @IsISO8601()
    @IsOptional()
    deadline?: string;

    @ApiPropertyOptional({ enum: TaskPriority })
    @IsEnum(TaskPriority)
    @IsOptional()
    priority?: TaskPriority;

    @ApiPropertyOptional({ enum: TaskStatus })
    @IsEnum(TaskStatus)
    @IsOptional()
    status?: TaskStatus;
}

export class CreateCommentDto implements CreateCommentRequest {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    content: string;
}
