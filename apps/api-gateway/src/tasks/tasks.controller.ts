import { Body, Controller, Delete, Get, Inject, Param, Post, Put, Query, UseGuards, Req } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { ApiTags } from '@nestjs/swagger';
import { timeout } from 'rxjs';
import { CreateCommentDto, CreateTaskDto, UpdateTaskDto } from './dto/tasks.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('tasks')
@Controller('tasks')
export class TasksController {
    constructor(@Inject('TASKS_SERVICE') private client: ClientProxy) { }

    @Post()
    @UseGuards(JwtAuthGuard)
    create(@Body() dto: CreateTaskDto) {
        return this.client.send('tasks.create', dto).pipe(timeout(5000));
    }

    @Get()
    @UseGuards(JwtAuthGuard)
    findAll(@Query('page') page: number = 1, @Query('size') size: number = 10) {
        return this.client.send('tasks.findAll', { page, size }).pipe(timeout(5000));
    }

    @Get(':id')
    @UseGuards(JwtAuthGuard)
    findOne(@Param('id') id: string) {
        return this.client.send('tasks.findOne', id).pipe(timeout(5000));
    }

    @Put(':id')
    @UseGuards(JwtAuthGuard)
    update(@Param('id') id: string, @Body() dto: UpdateTaskDto) {
        return this.client.send('tasks.update', { id, ...dto }).pipe(timeout(5000));
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    remove(@Param('id') id: string) {
        return this.client.send('tasks.remove', id).pipe(timeout(5000));
    }

    @Post(':id/comments')
    @UseGuards(JwtAuthGuard)
    createComment(@Param('id') id: string, @Body() dto: CreateCommentDto, @Req() req: any) {
        return this.client.send('tasks.createComment', { taskId: id, userId: req.user.id, ...dto }).pipe(timeout(5000));
    }

    @Get(':id/comments')
    findAllComments(@Param('id') id: string, @Query('page') page: number = 1, @Query('size') size: number = 10) {
        return this.client.send('tasks.findAllComments', { taskId: id, page, size }).pipe(timeout(5000));
    }
}
