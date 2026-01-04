export const PlayerType = {
    HUMAN: 'HUMAN',
    AI: 'AI'
} as const;

export type PlayerType = typeof PlayerType[keyof typeof PlayerType];

export type LobbyPlayer = {
    playerId: string;
    userName: string;
    profilePicture: string;
    playerType: PlayerType;
    isReady: boolean;
}