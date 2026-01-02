import { Box, Typography, CircularProgress, Alert } from '@mui/material';
import { useSecurity } from '../../hooks/useSecurity';
import { useAllAchievements, usePlayerAchievements } from '../../hooks/useAchievements';
import { AchievementCard } from '../cards/AchievementCard';
import { useMemo } from 'react';

interface GameAchievementsSectionProps {
    gameId: string;
}

export function GameAchievementsSection({ gameId }: GameAchievementsSectionProps) {
    const { loggedInUser } = useSecurity();
    const { data: allAchievements = [], isLoading: loadingAll } = useAllAchievements();
    const { data: playerAchievements = [], isLoading: loadingPlayer } =
        usePlayerAchievements(loggedInUser?.id);

    // Filter achievements related to this game (you might need to add gameId to Achievement model)
    // For now, showing all achievements as an example
    const gameAchievements = useMemo(() => {
        // TODO: Filter by gameId when backend supports it
        return allAchievements;
    }, [allAchievements]);

    const unlockedIds = useMemo(
        () => new Set(playerAchievements.map((pa) => pa.achievementId)),
        [playerAchievements]
    );

    const stats = useMemo(() => {
        const unlockedCount = gameAchievements.filter((a) =>
            unlockedIds.has(a.id)
        ).length;
        const totalCount = gameAchievements.length;

        return { unlockedCount, totalCount };
    }, [gameAchievements, unlockedIds]);

    if (loadingAll || loadingPlayer) {
        return (
            <Box display="flex" justifyContent="center" p={4}>
                <CircularProgress />
            </Box>
        );
    }

    if (gameAchievements.length === 0) {
        return (
            <Alert severity="info">
                No achievements available for this game yet.
            </Alert>
        );
    }

    return (
        <Box>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Typography variant="h5" fontWeight="bold">
                    Achievements
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    {stats.unlockedCount} / {stats.totalCount} unlocked
                </Typography>
            </Box>

            <Box display="flex" flexWrap="wrap" gap={3}>
                {gameAchievements.map((achievement) => {
                    const isUnlocked = unlockedIds.has(achievement.id);
                    const playerAchievement = playerAchievements.find(
                        (pa) => pa.achievementId === achievement.id
                    );

                    return (
                        <AchievementCard
                            key={achievement.id}
                            achievement={achievement}
                            isUnlocked={isUnlocked}
                            unlockedAt={playerAchievement?.unlockedAt}
                        />
                    );
                })}
            </Box>
        </Box>
    );
}