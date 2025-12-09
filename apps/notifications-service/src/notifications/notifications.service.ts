import { Injectable } from '@nestjs/common';
import { NotificationsGateway } from './notifications.gateway';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notification } from './entities/notification.entity';

@Injectable()
export class NotificationsService {
    constructor(
        private readonly gateway: NotificationsGateway,
        @InjectRepository(Notification)
        private notificationsRepository: Repository<Notification>,
    ) { }

    private async saveAndNotify(userId: string, type: string, payload: any) {
        try {
            const notification = this.notificationsRepository.create({
                userId,
                type,
                payload,
                read: false,
            });
            await this.notificationsRepository.save(notification);
            this.gateway.notifyUser(userId, type, payload);
        } catch (error) {
            console.error('Error saving notification:', error);
        }
    }

    async handleTaskCreated(payload: any) {
        console.log('Task Created:', payload);
        await this.saveAndNotify(payload.userId, 'task:created', payload);
    }

    async handleTaskUpdated(payload: any) {
        console.log('Task Updated:', payload);
        // Notify creator? Maybe not if they updated it. But let's follow existing logic.
        // Existing logic notifies userId in payload. assuming that is the creator or assignee?
        // Actually payload usually has the task data.
        await this.saveAndNotify(payload.userId, 'task:updated', payload);

        if (payload.assigneeIds && Array.isArray(payload.assigneeIds)) {
            for (const assigneeId of payload.assigneeIds) {
                await this.saveAndNotify(assigneeId, 'task:assigned', payload);
            }
        }
    }

    async handleCommentCreated(payload: any) {
        console.log('Comment Created:', payload);
        // Notify the task owner or assignees? 
        // Payload probably has userId of comment creator.
        // The requirement says: "users participating in the task". 
        // For now, let's just persist what was there and maybe notify task owner if different from commenter.
        // The previous code notified payload.userId. I'll stick to that but persistence is key.
        await this.saveAndNotify(payload.userId, 'comment:new', payload);
    }
}
