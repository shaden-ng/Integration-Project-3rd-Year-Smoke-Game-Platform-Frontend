export type NotificationType =
    | 'NEW_ACHIEVEMENT'
    | 'TURN_CHANGE'
    | 'FRIEND_REQUEST'
    | 'PURCHASE_CONFIRMATION';

export type Notification = {
    id: string;
    recipientId: string;
    title: string;
    description: string;
    type: NotificationType;
    createdAt: string;
    isRead: boolean;
}