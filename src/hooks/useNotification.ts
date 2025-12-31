import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as notificationService from '../services/notificationService';
import type { NotificationType } from '../model/Notification';

export function usePlayerNotifications(playerId: string | undefined) {
    return useQuery({
        queryKey: ['notifications', playerId],
        queryFn: () => notificationService.getPlayerNotifications(playerId!),
        enabled: !!playerId,
        refetchInterval: 30000,
    });
}

export function useUnreadNotifications(playerId: string | undefined) {
    return useQuery({
        queryKey: ['notifications', 'unread', playerId],
        queryFn: () => notificationService.getUnreadNotifications(playerId!),
        enabled: !!playerId,
        refetchInterval: 10000,
    });
}

export function useCreateNotification() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
                         playerId,
                         title,
                         description,
                         type
                     }: {
            playerId: string;
            title: string;
            description: string;
            type: NotificationType;
        }) => notificationService.createNotification(playerId, title, description, type),
        onSuccess: async (_, variables) => {
            await queryClient.invalidateQueries({
                queryKey: ['notifications', variables.playerId]
            });
            await queryClient.invalidateQueries({
                queryKey: ['notifications', 'unread', variables.playerId]
            });
        },
    });
}

export function useMarkNotificationAsRead() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ playerId, notificationId }: {
            playerId: string;
            notificationId: string
        }) => notificationService.markNotificationAsRead(playerId, notificationId),
        onSuccess: async (_, variables) => {
            await queryClient.invalidateQueries({
                queryKey: ['notifications', variables.playerId]
            });
            await queryClient.invalidateQueries({
                queryKey: ['notifications', 'unread', variables.playerId]
            });
        },
    });
}

export function useDeleteNotification() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ playerId, notificationId }: {
            playerId: string;
            notificationId: string
        }) => notificationService.deleteNotification(playerId, notificationId),
        onSuccess: async (_, variables) => {
            await queryClient.invalidateQueries({
                queryKey: ['notifications', variables.playerId]
            });
            await queryClient.invalidateQueries({
                queryKey: ['notifications', 'unread', variables.playerId]
            });
        },
    });
}