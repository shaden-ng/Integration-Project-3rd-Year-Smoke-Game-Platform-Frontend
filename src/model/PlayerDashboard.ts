export interface PlayerDashboard {
    playerId: string;
    userName: string;
    profilePicture: string;
    totalPoints: number;
    gamesOwned: number;
    totalPlayTimeMinutes: number;
    achievementsUnlocked: number;
    achievementsTotal: number;
    topGames: GameStatSummary[];
    recentActivity: RecentActivity[];
}

export interface GameStatSummary {
    gameId: string;
    gameName: string;
    mainImage: string;
    playTimeMinutes: number;
    isFavourite: boolean;
}

export interface RecentActivity {
    type: string;
    description: string;
    timestamp: string;
}
