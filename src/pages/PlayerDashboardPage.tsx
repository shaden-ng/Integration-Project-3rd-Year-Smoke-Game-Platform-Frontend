import { Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import {
    Box,
    Typography,
    Paper,
    Avatar,
    Skeleton,
    Alert,
    Chip,
    LinearProgress,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { usePlayerLibrary } from '../hooks/useLibrary';
import { usePlayerAchievements, useAllAchievements } from '../hooks/useAchievements';
import { useSecurity } from '../hooks/useSecurity';
import DashboardIcon from '@mui/icons-material/Dashboard';
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import StarIcon from '@mui/icons-material/Star';

export function PlayerDashboardPage() {
    return (
        <ErrorBoundary fallback={<ErrorFallback />}>
            <Suspense fallback={<DashboardFallback />}>
                <PlayerDashboardContent />
            </Suspense>
        </ErrorBoundary>
    );
}

function PlayerDashboardContent() {
    const { loggedInUser } = useSecurity();
    const { data: library = [], isLoading: libraryLoading } = usePlayerLibrary();
    const { data: playerAchievements = [], isLoading: achievementsLoading } = usePlayerAchievements(loggedInUser?.id);
    const { data: allAchievements = [] } = useAllAchievements();

    if (libraryLoading || achievementsLoading) {
        return <DashboardFallback />;
    }

    // Calculate stats from library
    const totalPlayTimeMinutes = library.reduce((sum, item) => sum + Math.floor(item.playTime / 60), 0);
    const totalPlayTimeHours = Math.floor(totalPlayTimeMinutes / 60);
    const favouriteGames = library.filter(item => item.isFavourite);

    // Sort by play time for top games
    const topGames = [...library]
        .sort((a, b) => b.playTime - a.playTime)
        .slice(0, 5);

    // Achievement stats
    const achievementProgress = allAchievements.length > 0
        ? (playerAchievements.length / allAchievements.length) * 100
        : 0;

    // Total points from achievements
    const totalPoints = playerAchievements.reduce((sum, a) => sum + a.pointsReward, 0);

    return (
        <Box sx={{ p: 4, maxWidth: 1400, mx: 'auto', mt: 8 }}>
            {/* Header */}
            <Box display="flex" alignItems="center" gap={2} mb={4}>
                <DashboardIcon sx={{ fontSize: 48, color: 'primary.main' }} />
                <Typography variant="h3" fontWeight="bold">
                    My Dashboard
                </Typography>
            </Box>

            {/* Profile Summary */}
            <Paper sx={{ p: 3, mb: 4, background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)' }}>
                <Box display="flex" alignItems="center" gap={3}>
                    <Avatar
                        sx={{ width: 80, height: 80, bgcolor: 'primary.main', fontSize: '2rem' }}
                    >
                        {loggedInUser?.userName?.charAt(0).toUpperCase()}
                    </Avatar>
                    <Box>
                        <Typography variant="h4" fontWeight="bold">
                            {loggedInUser?.userName}
                        </Typography>
                        <Box display="flex" gap={2} mt={1}>
                            <Chip
                                icon={<StarIcon />}
                                label={`${totalPoints} Points`}
                                color="warning"
                            />
                            <Chip
                                icon={<SportsEsportsIcon />}
                                label={`${library.length} Games`}
                                color="primary"
                            />
                        </Box>
                    </Box>
                </Box>
            </Paper>

            {/* Stats Grid */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Paper sx={{ p: 3, textAlign: 'center' }}>
                        <SportsEsportsIcon sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
                        <Typography variant="h4" fontWeight="bold">
                            {library.length}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Games Owned
                        </Typography>
                    </Paper>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Paper sx={{ p: 3, textAlign: 'center' }}>
                        <AccessTimeIcon sx={{ fontSize: 40, color: 'info.main', mb: 1 }} />
                        <Typography variant="h4" fontWeight="bold">
                            {totalPlayTimeHours}h
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Total Play Time
                        </Typography>
                    </Paper>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Paper sx={{ p: 3, textAlign: 'center' }}>
                        <EmojiEventsIcon sx={{ fontSize: 40, color: 'warning.main', mb: 1 }} />
                        <Typography variant="h4" fontWeight="bold">
                            {playerAchievements.length}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Achievements
                        </Typography>
                    </Paper>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Paper sx={{ p: 3, textAlign: 'center' }}>
                        <StarIcon sx={{ fontSize: 40, color: 'success.main', mb: 1 }} />
                        <Typography variant="h4" fontWeight="bold">
                            {favouriteGames.length}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Favourite Games
                        </Typography>
                    </Paper>
                </Grid>
            </Grid>

            {/* Achievement Progress */}
            <Paper sx={{ p: 3, mb: 4 }}>
                <Typography variant="h6" gutterBottom display="flex" alignItems="center" gap={1}>
                    <EmojiEventsIcon color="warning" /> Achievement Progress
                </Typography>
                <Box display="flex" alignItems="center" gap={2} mb={1}>
                    <Typography variant="body1">
                        {playerAchievements.length} / {allAchievements.length}
                    </Typography>
                    <Chip
                        label={`${achievementProgress.toFixed(1)}%`}
                        color="primary"
                        size="small"
                    />
                </Box>
                <LinearProgress
                    variant="determinate"
                    value={achievementProgress}
                    sx={{ height: 10, borderRadius: 5 }}
                />
            </Paper>

            {/* Top Games */}
            {topGames.length > 0 && (
                <Paper sx={{ p: 3 }}>
                    <Typography variant="h6" gutterBottom display="flex" alignItems="center" gap={1}>
                        <SportsEsportsIcon color="primary" /> Most Played Games
                    </Typography>
                    <Box display="flex" flexDirection="column" gap={2}>
                        {topGames.map((game, index) => (
                            <Box
                                key={game.id}
                                display="flex"
                                alignItems="center"
                                gap={2}
                                sx={{
                                    p: 2,
                                    borderRadius: 1,
                                    bgcolor: 'background.default',
                                }}
                            >
                                <Typography variant="h6" sx={{ width: 30, color: 'text.secondary' }}>
                                    #{index + 1}
                                </Typography>
                                <Avatar
                                    src={game.mainImage}
                                    variant="rounded"
                                    sx={{ width: 48, height: 48 }}
                                >
                                    <SportsEsportsIcon />
                                </Avatar>
                                <Box flex={1}>
                                    <Typography variant="body1" fontWeight="bold">
                                        {game.gameName}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {Math.floor(game.playTime / 3600)}h {Math.floor((game.playTime % 3600) / 60)}m played
                                    </Typography>
                                </Box>
                                {game.isFavourite && (
                                    <StarIcon sx={{ color: 'warning.main' }} />
                                )}
                            </Box>
                        ))}
                    </Box>
                </Paper>
            )}

            {library.length === 0 && (
                <Alert severity="info">
                    No games in your library yet. Visit the Store to get started!
                </Alert>
            )}
        </Box>
    );
}

function ErrorFallback() {
    return (
        <Box display="flex" justifyContent="center" p={4}>
            <Alert severity="error">
                <strong>Failed to load dashboard</strong>
                <br />
                Please try again later.
            </Alert>
        </Box>
    );
}

function DashboardFallback() {
    return (
        <Box sx={{ p: 4, maxWidth: 1400, mx: 'auto' }}>
            <Skeleton variant="text" width={300} height={60} sx={{ mb: 4 }} />
            <Skeleton variant="rounded" width="100%" height={120} sx={{ mb: 4 }} />
            <Grid container spacing={3}>
                {Array.from({ length: 4 }).map((_, i) => (
                    <Grid size={{ xs: 12, sm: 6, md: 3 }} key={i}>
                        <Skeleton variant="rounded" height={120} />
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
}
