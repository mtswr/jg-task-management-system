export enum TaskPriority {
    LOW = 'LOW',
    MEDIUM = 'MEDIUM',
    HIGH = 'HIGH',
    URGENT = 'URGENT'
}

export enum TaskStatus {
    TODO = 'TODO',
    IN_PROGRESS = 'IN_PROGRESS',
    REVIEW = 'REVIEW',
    DONE = 'DONE'
}

export interface Task {
    id: string;
    title: string;
    description: string;
    deadline: string;
    priority: TaskPriority;
    status: TaskStatus;
    assigneeIds: string[];
    createdAt: string;
    updatedAt: string;
}

export interface CreateTaskRequest {
    title: string;
    description: string;
    deadline: string;
    priority: TaskPriority;
    assigneeIds?: string[];
}

export interface UpdateTaskRequest {
    title?: string;
    description?: string;
    deadline?: string;
    priority?: TaskPriority;
    status?: TaskStatus;
    assigneeIds?: string[];
}

export interface Comment {
    id: string;
    content: string;
    userId: string;
    taskId: string;
    createdAt: string;
}

export interface CreateCommentRequest {
    content: string;
}
