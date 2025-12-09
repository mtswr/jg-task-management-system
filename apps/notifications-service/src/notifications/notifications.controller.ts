import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { NotificationsService } from './notifications.service';

@Controller()
export class NotificationsController {
    constructor(private readonly notificationsService: NotificationsService) { }

    @EventPattern('task.created')
    handleTaskCreated(@Payload() payload: any) {
        this.notificationsService.handleTaskCreated(payload);
    }

    @EventPattern('task.updated')
    handleTaskUpdated(@Payload() payload: any) {
        this.notificationsService.handleTaskUpdated(payload);
    }

    @EventPattern('comment.created')
    handleCommentCreated(@Payload() payload: any) {
        this.notificationsService.handleCommentCreated(payload);
    }
}
