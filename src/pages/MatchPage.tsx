import { Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { useNavigate, useParams } from 'react-router';
import {
    Alert,
    Box,
    Button,
    Skeleton,
    Typography,
    Paper,
    List,
    ListItem,
    ListItemAvatar,
    ListItemText,
    Avatar,
    Chip,
    Divider,
} from '@mui/material';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import { useQuery } from '@tanstack/react-query';
import { useSecurity } from '../hooks/useSecurity';
import { useLeaveLobby } from '../hooks/useLobby';
import * as lobbyService from '../services/lobbyService';
import { useGetGame } from '../hooks/useGames';

export function MatchPage() {
    return (
        <ErrorBoundary fallback={<ErrorFallback />}>
            <Suspense fallback={<MatchPageFallback />}>
                <MatchPageContent />
            </Suspense>
        </ErrorBoundary>
    );
}

function MatchPageContent() {
    const { lobbyId } = useParams<{ lobbyId: string }>();
    const navigate = useNavigate();
    const { loggedInUser } = useSecurity();
    const { mutate: leaveLobby } = useLeaveLobby();

    const { data: lobby, isLoading: lobbyLoading, error: lobbyError } = useQuery({
        queryKey: ['lobby', lobbyId],
        queryFn: () => lobbyService.getLobbyDetails(lobbyId!),
        enabled: !!lobbyId,
        refetchInterval: 3000,
    });

    const { data: match, isLoading: matchLoading } = useQuery({
        queryKey: ['match', 'lobby', lobbyId],
        queryFn: () => lobbyService.getLobbyMatch(lobbyId!),
        enabled: !!lobbyId,
        refetchInterval: 2000,
    });

    const { game, isLoading: gameLoading } = useGetGame(lobby?.gameId);

    const handleLeaveGame = () => {
        if (lobbyId && loggedInUser?.id) {
            leaveLobby(
                { playerId: loggedInUser.id, lobbyId },
                {
                    onSuccess: () => {
                        navigate('/lobby');
                    },
                }
            );
        }
    };

    if (lobbyLoading || matchLoading || gameLoading) {
        return <MatchPageFallback />;
    }

    if (lobbyError || !lobby || !game || !match) {
        return <ErrorFallback />;
    }

    const isHost = loggedInUser?.id === lobby.host;

    const gameUrl = `http://localhost:5174/?gameInstanceId=${match.gameInstanceId}`;

    return (
        <Box sx={{ display: 'flex', height: 'calc(100vh - 64px)', overflow: 'hidden' }}>

            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', p: 2 }}>
                <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>
                        {game.name}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                        <Chip
                            label={`Match: ${match.status}`}
                            color={match.status === 'IN_PROGRESS' ? 'success' : match.status === 'FINISHED' ? 'default' : 'warning'}
                        />
                    </Box>
                </Box>

                <Typography variant="caption" color="text.secondary" sx={{ mb: 1 }}>
                    Match Time: {Math.floor(match.playTimeInSeconds / 60)}m {match.playTimeInSeconds % 60}s
                </Typography>

                <Box
                    sx={{
                        flex: 1,
                        border: '2px solid',
                        borderColor: 'divider',
                        borderRadius: 2,
                        overflow: 'hidden',
                        bgcolor: 'background.paper',
                    }}
                >
                    <iframe
                        src={gameUrl}
                        title={game.name}
                        style={{
                            width: '100%',
                            height: '100%',
                            border: 'none',
                        }}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                </Box>
            </Box>

            <Paper
                sx={{
                    width: 320,
                    display: 'flex',
                    flexDirection: 'column',
                    borderLeft: 1,
                    borderColor: 'divider',
                }}
            >
                <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        Players ({lobby.players.length}/{game.maxPlayers})
                    </Typography>
                    {isHost && (
                        <Chip label="You're the host" color="primary" size="small" sx={{ mt: 1 }} />
                    )}
                </Box>

                <List sx={{ flex: 1, overflow: 'auto', p: 2 }}>
                    {lobby.players.map((player) => {
                        const isCurrentPlayer = player.playerId === loggedInUser?.id;
                        const isPlayerHost = player.playerId === lobby.host;

                        return (
                            <ListItem
                                key={player.playerId}
                                sx={{
                                    bgcolor: isCurrentPlayer ? 'action.selected' : 'transparent',
                                    borderRadius: 1,
                                    mb: 1,
                                }}
                            >
                                <ListItemAvatar>
                                    <Avatar alt={player.userName} src={player.profilePicture} />
                                </ListItemAvatar>
                                <ListItemText
                                    primary={
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <Typography variant="body2">
                                                {player.userName}
                                            </Typography>
                                            {isCurrentPlayer && (
                                                <Chip label="You" size="small" color="info" />
                                            )}
                                            {isPlayerHost && (
                                                <Chip label="Host" size="small" color="warning" />
                                            )}
                                        </Box>
                                    }
                                />
                            </ListItem>
                        );
                    })}
                </List>

                <Divider />

                <Box sx={{ p: 2 }}>
                    <Button
                        variant="outlined"
                        color="error"
                        size="large"
                        startIcon={<ExitToAppIcon />}
                        onClick={handleLeaveGame}
                        fullWidth
                    >
                        Leave Match
                    </Button>
                </Box>
            </Paper>
        </Box>
    );
}

function ErrorFallback() {
    const navigate = useNavigate();

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '60vh',
                gap: 2,
            }}
        >
            <Alert severity="error" sx={{ maxWidth: 500 }}>
                <Typography variant="body1">
                    Failed to load match. The lobby may not exist or the game is no longer available.
                </Typography>
            </Alert>
            <Button variant="contained" onClick={() => navigate('/lobby')}>
                Back to Lobbies
            </Button>
        </Box>
    );
}

function MatchPageFallback() {
    return (
        <Box sx={{ display: 'flex', height: 'calc(100vh - 64px)' }}>
            <Box sx={{ flex: 1, p: 2 }}>
                <Skeleton variant="text" width={200} height={40} sx={{ mb: 2 }} />
                <Skeleton variant="rounded" height="100%" />
            </Box>
            <Box sx={{ width: 320, p: 2 }}>
                <Skeleton variant="text" width={150} height={32} sx={{ mb: 2 }} />
                <Skeleton variant="rounded" height={400} />
            </Box>
        </Box>
    );
}