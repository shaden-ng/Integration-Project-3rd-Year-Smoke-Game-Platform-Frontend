import axios from 'axios';
import type { Achievement } from '../model/Achievement';
import type { PlayerAchievement } from '../model/PlayerAchievement';

export async function getAllAchievements(): Promise<Achievement[]> {
    const { data } = await axios.get<Achievement[]>('/api/achievements');
    return data;
}

export async function getAchievementById(achievementId: string): Promise<Achievement> {
    const { data } = await axios.get<Achievement>(`/api/achievements/${achievementId}`);
    return data;
}

export async function getAchievementByGameId(gameId: string): Promise<Achievement> {
    const { data } = await axios.get<Achievement>(`/api/achievements/${gameId}`);
    return data;
}

export async function getPlayerAchievements(playerId: string): Promise<PlayerAchievement[]> {
    const { data } = await axios.get<PlayerAchievement[]>(
        `/api/players/${playerId}/achievements`
    );
    return data;
}

export async function unlockAchievement(
    playerId: string,
    achievementId: string
): Promise<PlayerAchievement> {
    const { data } = await axios.post<PlayerAchievement>(
        `/api/players/${playerId}/achievements/unlock`,
        { achievementId }
    );
    return data;
}

export async function hasPlayerUnlockedAchievement(
    playerId: string,
    achievementId: string
): Promise<boolean> {
    const { data } = await axios.get<boolean>(
        `/api/players/${playerId}/achievements/${achievementId}/unlocked`
    );
    return data;
}