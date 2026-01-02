export interface ChatRoom {
    id: string;
    type: 'LOBBY' | 'MATCH' | 'PRIVATE';
    lobbyId?: string;
    conversationId?: string;
    participantIds: string[];
    createdAt: string;
    closedAt?: string;
    isClosed: boolean;
}