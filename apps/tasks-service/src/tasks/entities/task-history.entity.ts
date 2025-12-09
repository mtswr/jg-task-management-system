import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class TaskHistory {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    taskId: string;

    @Column()
    action: string; // CREATED, UPDATED, COMMENT_ADDED

    @Column('simple-json', { nullable: true })
    changes: any;

    @Column({ nullable: true })
    userId: string; // Who performed the action

    @CreateDateColumn()
    createdAt: Date;
}
