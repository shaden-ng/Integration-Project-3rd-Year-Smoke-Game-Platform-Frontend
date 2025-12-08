export interface LibraryItem {
    isAvailable: boolean;
    isMultiplayer: boolean;
    id: string;
    gameId: string;
    playerId: string;
    purchaseTime: string;
    score: string;
    playTime: number;
    isFavourite: boolean;
    gameName: string;
    mainImage?: string;
    screenshots?: string[];
}