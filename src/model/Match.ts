export interface Match {
    id: string;
    lobbyId: string;
    gameInstanceId: string;
    status: 'IN_PROGRESS' | 'FINISHED' | 'CANCELLED';
    startTime: string;
    endTime?: string;
    playTimeInSeconds: number;
}