export type NotificationType =
    | 'NEW_ACHIEVEMENT'
    | 'TURN_CHANGE'
    | 'FRIEND_REQUEST_SENT'
    | 'FRIEND_REQUEST_ACCEPTED'
    | 'PURCHASE_CONFIRMATION';

export type Notification = {
    id: string;
    recipientId: string;
    senderId: string;
    title: string;
    description: string;
    type: NotificationType;
    createdAt: string;
    isRead: boolean;
}