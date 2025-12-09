import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { TasksService } from './tasks.service';

@Controller()
export class TasksController {
    constructor(private readonly tasksService: TasksService) { }

    @MessagePattern('tasks.create')
    create(@Payload() dto: any) {
        return this.tasksService.create(dto);
    }

    @MessagePattern('tasks.findAll')
    findAll(@Payload() dto: { page: number; size: number }) {
        return this.tasksService.findAll(dto.page, dto.size);
    }

    @MessagePattern('tasks.findOne')
    findOne(@Payload() id: string) {
        return this.tasksService.findOne(id);
    }

    @MessagePattern('tasks.update')
    update(@Payload() dto: { id: string;[key: string]: any }) {
        const { id, ...updateDto } = dto;
        return this.tasksService.update(id, updateDto);
    }

    @MessagePattern('tasks.remove')
    remove(@Payload() id: string) {
        return this.tasksService.remove(id);
    }

    @MessagePattern('tasks.createComment')
    createComment(@Payload() dto: { taskId: string;[key: string]: any }) {
        const { taskId, ...commentDto } = dto;
        return this.tasksService.createComment(taskId, commentDto);
    }

    @MessagePattern('tasks.findAllComments')
    findAllComments(@Payload() dto: { taskId: string; page: number; size: number }) {
        return this.tasksService.findAllComments(dto.taskId, dto.page, dto.size);
    }
}
