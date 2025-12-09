import { WebSocketGateway, WebSocketServer, OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
    cors: {
        origin: '*',
    },
})
export class NotificationsGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
    @WebSocketServer() server: Server;
    private userSockets: Map<string, string[]> = new Map(); // userId -> socketIds[]

    afterInit(server: Server) {
        console.log('WebSocket Gateway initialized');
    }

    handleConnection(client: Socket, ...args: any[]) {
        const userId = client.handshake.query.userId as string;
        if (userId) {
            console.log(`Client connected: ${client.id} (User: ${userId})`);
            const sockets = this.userSockets.get(userId) || [];
            sockets.push(client.id);
            this.userSockets.set(userId, sockets);
            client.join(`user-${userId}`);
        } else {
            console.log(`Client connected without userId: ${client.id}`);
        }
    }

    handleDisconnect(client: Socket) {
        console.log(`Client disconnected: ${client.id}`);
        this.userSockets.forEach((sockets, userId) => {
            const index = sockets.indexOf(client.id);
            if (index !== -1) {
                sockets.splice(index, 1);
                if (sockets.length === 0) {
                    this.userSockets.delete(userId);
                } else {
                    this.userSockets.set(userId, sockets);
                }
            }
        });
    }

    notifyUser(userId: string, event: string, payload: any) {
        this.server.to(`user-${userId}`).emit(event, payload);
    }
}
