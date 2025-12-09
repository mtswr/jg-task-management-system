import { useState, useEffect } from 'react';
import type { User } from '@repo/types';
import { usersService } from '../services/users.service';
import { toast } from '../components/ui/toast';

export function useUsers() {
    const [users, setUsers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        let mounted = true;

        async function loadUsers() {
            try {
                setIsLoading(true);
                const data = await usersService.getUsers();
                if (mounted) {
                    setUsers(data);
                }
            } catch (error) {
                toast.error('Failed to load users');
            } finally {
                if (mounted) {
                    setIsLoading(false);
                }
            }
        }

        loadUsers();

        return () => {
            mounted = false;
        };
    }, []);

    return { users, isLoading };
}
