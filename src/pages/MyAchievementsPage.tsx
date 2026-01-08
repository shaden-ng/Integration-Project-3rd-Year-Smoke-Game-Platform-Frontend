import { Suspense, useMemo } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import {
    Box,
    Typography,
    Skeleton,
    Alert,
    Paper,
    LinearProgress,
    Chip,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { useSecurity } from '../hooks/useSecurity';
import { usePlayerAchievements, useAllAchievements } from '../hooks/useAchievements';
import { usePlayerLibrary } from '../hooks/useLibrary';
import { AchievementCard } from '../components/cards/AchievementCard';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

export function MyAchievementsPage() {
    return (
        <ErrorBoundary fallback={<ErrorFallback />}>
            <Suspense fallback={<AchievementsFallback />}>
                <MyAchievementsPageContent />
            </Suspense>
        </ErrorBoundary>
    );
}

function MyAchievementsPageContent() {
    const { loggedInUser } = useSecurity();
    const { data: allAchievements = [], isLoading: loadingAll } = useAllAchievements();
    const { data: playerAchievements = [], isLoading: loadingPlayer } =
        usePlayerAchievements(loggedInUser?.id);
    const { data: playerLibrary = [], isLoading: loadingLibrary } =
        usePlayerLibrary();

    const filteredAchievements = useMemo(() => {
        const gameIds = new Set(playerLibrary.map((item) => item.gameId));
        return allAchievements.filter((achievement) =>
            gameIds.has(achievement.gameId)
        );
    }, [allAchievements, playerLibrary]);

    const stats = useMemo(() => {
        const unlockedCount = playerAchievements.filter((pa) => {
            const achievement = filteredAchievements.find(a => a.id === pa.achievementId);
            return achievement !== undefined;
        }).length;
        const totalCount = filteredAchievements.length;
        const percentage = totalCount > 0 ? (unlockedCount / totalCount) * 100 : 0;
        const totalPoints = playerAchievements
            .filter((pa) => {
                const achievement = filteredAchievements.find(a => a.id === pa.achievementId);
                return achievement !== undefined;
            })
            .reduce((sum, pa) => sum + pa.pointsReward, 0);

        return {
            unlockedCount,
            totalCount,
            percentage,
            totalPoints,
        };
    }, [playerAchievements, filteredAchievements]);

    const unlockedIds = useMemo(
        () => new Set(playerAchievements.map((pa) => pa.achievementId)),
        [playerAchievements]
    );

    if (loadingAll || loadingPlayer || loadingLibrary) {
        return <AchievementsFallback />;
    }

    return (
        <Box sx={{ p: 4, maxWidth: 1400, mx: 'auto', mt: 8 }}>
            <Box display="flex" alignItems="center" gap={2} mb={4}>
                <EmojiEventsIcon sx={{ fontSize: 48, color: 'warning.main' }} />
                <Typography variant="h3" fontWeight="bold">
                    So many trophies!
                </Typography>
            </Box>

            <Paper sx={{ p: 3, mb: 4 }}>
                <Grid container spacing={3}>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Typography variant="h6" gutterBottom>
                            Progress
                        </Typography>
                        <Box display="flex" alignItems="center" gap={2} mb={1}>
                            <Typography variant="h4" fontWeight="bold">
                                {stats.unlockedCount} / {stats.totalCount}
                            </Typography>
                            <Chip
                                label={`${stats.percentage.toFixed(1)}%`}
                                color="primary"
                            />
                        </Box>
                        <LinearProgress
                            variant="determinate"
                            value={stats.percentage}
                            sx={{ height: 10, borderRadius: 5 }}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <Typography variant="h6" gutterBottom>
                            Total Points Earned
                        </Typography>
                        <Typography variant="h4" fontWeight="bold" color="success.main">
                            {stats.totalPoints} points
                        </Typography>
                    </Grid>
                </Grid>
            </Paper>

            {stats.unlockedCount > 0 && (
                <>
                    <Typography variant="h5" fontWeight="bold" mb={2}>
                        Unlocked Achievements ({stats.unlockedCount})
                    </Typography>
                    <Box display="flex" flexWrap="wrap" gap={3} mb={4}>
                        {filteredAchievements
                            .filter((achievement) => unlockedIds.has(achievement.id))
                            .map((achievement) => {
                                const playerAchievement = playerAchievements.find(
                                    (pa) => pa.achievementId === achievement.id
                                );
                                return (
                                    <AchievementCard
                                        key={achievement.id}
                                        achievement={achievement}
                                        isUnlocked={true}
                                        unlockedAt={playerAchievement?.unlockedAt}
                                    />
                                );
                            })}
                    </Box>
                </>
            )}

            {stats.totalCount > stats.unlockedCount && (
                <>
                    <Typography variant="h5" fontWeight="bold" mb={2}>
                        Locked Achievements ({stats.totalCount - stats.unlockedCount})
                    </Typography>
                    <Box display="flex" flexWrap="wrap" gap={3}>
                        {filteredAchievements
                            .filter((achievement) => !unlockedIds.has(achievement.id))
                            .map((achievement) => (
                                <AchievementCard
                                    key={achievement.id}
                                    achievement={achievement}
                                    isUnlocked={false}
                                />
                            ))}
                    </Box>
                </>
            )}

            {filteredAchievements.length === 0 && (
                <Alert severity="info">
                    No achievements available yet. Add games to your library to see achievements!
                </Alert>
            )}
        </Box>
    );
}

function ErrorFallback() {
    return (
        <Box display="flex" justifyContent="center" p={4}>
            <Alert severity="error">
                <strong>Failed to load achievements</strong>
                <br />
                Please try again later.
            </Alert>
        </Box>
    );
}

function AchievementsFallback() {
    return (
        <Box sx={{ p: 4, maxWidth: 1400, mx: 'auto' }}>
            <Skeleton variant="text" width={300} height={60} sx={{ mb: 4 }} />
            <Skeleton variant="rounded" width="100%" height={120} sx={{ mb: 4 }} />
            <Box display="flex" flexWrap="wrap" gap={3}>
                {Array.from({ length: 6 }).map((_, i) => (
                    <Skeleton key={i} variant="rounded" width={300} height={180} />
                ))}
            </Box>
        </Box>
    );
}