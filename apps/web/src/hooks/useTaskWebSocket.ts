import { useEffect } from 'react';
import { io, type Socket } from 'socket.io-client';
import type { Task } from '@repo/types';
import { toast } from '../components/ui/toast';

interface UseTaskWebSocketProps {
  userId: string | undefined;
  onTaskCreated: (task: Task) => void;
  onTaskUpdated: (task: Task) => void;
}

export const useTaskWebSocket = ({
  userId,
  onTaskCreated,
  onTaskUpdated,
}: UseTaskWebSocketProps) => {
  useEffect(() => {
    if (!userId) return;

    const wsUrl = import.meta.env.VITE_WS_URL || 'http://localhost:3004';
    const socket: Socket = io(wsUrl, {
      query: { userId },
    });

    socket.on('connect', () => {
      console.log('WebSocket connected');
    });

    socket.on('task:created', (task: Task) => {
      onTaskCreated(task);
      toast.info('New task created', {
        description: task.title,
      });
    });

    socket.on('task:updated', (updatedTask: Task) => {
      onTaskUpdated(updatedTask);
    });

    socket.on('comment:new', (data) => {
      console.log('New comment:', data);
    });

    socket.on('disconnect', () => {
      console.log('WebSocket disconnected');
    });

    socket.on('error', (error) => {
      console.error('WebSocket error:', error);
    });

    return () => {
      socket.disconnect();
    };
  }, [userId, onTaskCreated, onTaskUpdated]);
};
