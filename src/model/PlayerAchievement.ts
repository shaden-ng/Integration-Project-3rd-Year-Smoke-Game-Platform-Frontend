export type PlayerAchievement = {
    id: string;
    playerId: string;
    achievementId: string;
    achievementName: string;
    achievementDescription: string;
    iconUrl: string;
    pointsReward: number;
    unlockedAt: string;
}