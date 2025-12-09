import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Task } from './task.entity';

@Entity()
export class Comment {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    content: string;

    @Column()
    userId: string; // The user who created the comment

    @ManyToOne(() => Task, (task) => task.comments)
    task: Task;

    @Column()
    taskId: string;

    @CreateDateColumn()
    createdAt: Date;
}
