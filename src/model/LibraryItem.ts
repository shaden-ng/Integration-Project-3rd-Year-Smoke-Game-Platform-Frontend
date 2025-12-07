export interface LibraryItem {
    id: string;
    gameId: string;
    playerId: string;
    purchaseTime: string;
    score: string;
    playTime: number;
    isFavourite: boolean;
    gameName: string;
    screenshots?: string[];
}