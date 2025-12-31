export interface Message {
    id: string;
    chatRoomId: string;
    senderId?: string;
    senderUsername: string;
    content: string;
    timestamp: string;
    isSystemMessage: boolean;
}

export interface SendMessageRequest {
    content: string;
}