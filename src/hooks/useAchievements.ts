import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as achievementService from '../services/achievementService';

export function useAllAchievements() {
    return useQuery({
        queryKey: ['achievements'],
        queryFn: achievementService.getAllAchievements,
    });
}

export function useAchievements(achievementId: string | undefined) {
    return useQuery({
        queryKey: ['achievements', achievementId],
        queryFn: () => achievementService.getAchievementById(achievementId!),
        enabled: !!achievementId,
    });
}

export function usePlayerAchievements(playerId: string | undefined) {
    return useQuery({
        queryKey: ['achievements', 'player', playerId],
        queryFn: () => achievementService.getPlayerAchievements(playerId!),
        enabled: !!playerId,
        refetchInterval: 30000,
    });
}

export function useUnlockAchievement() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
                         playerId,
                         achievementId,
                     }: {
            playerId: string;
            achievementId: string;
        }) => achievementService.unlockAchievement(playerId, achievementId),
        onSuccess: async (_, variables) => {
            await queryClient.invalidateQueries({
                queryKey: ['achievements', 'player', variables.playerId],
            });
            await queryClient.invalidateQueries({
                queryKey: ['notifications', variables.playerId],
            });
        },
    });
}

export function useHasUnlockedAchievement(
    playerId: string | undefined,
    achievementId: string | undefined
) {
    return useQuery({
        queryKey: ['achievements', 'player', playerId, 'unlocked', achievementId],
        queryFn: () =>
            achievementService.hasPlayerUnlockedAchievement(playerId!, achievementId!),
        enabled: !!playerId && !!achievementId,
    });
}