import axios from 'axios';
import type { Notification, NotificationType } from '../model/Notification';

export async function getPlayerNotifications(playerId: string): Promise<Notification[]> {
    const { data } = await axios.get<Notification[]>(`/api/players/${playerId}/notifications`);
    return data;
}

export async function getUnreadNotifications(playerId: string): Promise<Notification[]> {
    const { data } = await axios.get<Notification[]>(`/api/players/${playerId}/notifications/unread`);
    return data;
}

export async function createNotification(
    playerId: string,
    title: string,
    description: string,
    type: NotificationType
): Promise<Notification> {
    const { data } = await axios.post<Notification>(
        `/api/players/${playerId}/notifications`,
        { title, description, type }
    );
    return data;
}

export async function markNotificationAsRead(
    playerId: string,
    notificationId: string
): Promise<Notification> {
    const { data } = await axios.put<Notification>(
        `/api/players/${playerId}/notifications/${notificationId}/read`
    );
    return data;
}


export async function deleteNotification(
    playerId: string,
    notificationId: string
): Promise<void> {
    await axios.delete(`/api/players/${playerId}/notifications/${notificationId}`);
}