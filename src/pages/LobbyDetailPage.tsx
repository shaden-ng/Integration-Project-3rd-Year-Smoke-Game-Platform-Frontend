import { Suspense, useEffect } from 'react';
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
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { useQuery } from '@tanstack/react-query';
import { useSecurity } from '../hooks/useSecurity';
import { useLeaveLobby, useJoinLobby, useAvailableLobbies, useToggleReady, useStartGame } from '../hooks/useLobby';
import * as lobbyService from '../services/lobbyService';
import {useGetGame} from "../hooks/useGames.ts";

export function LobbyDetailPage() {
    return (
        <ErrorBoundary fallback={<ErrorFallback />}>
            <Suspense fallback={<LobbyDetailFallback />}>
                <LobbyDetailPageContent />
            </Suspense>
        </ErrorBoundary>
    );
}

function LobbyDetailPageContent() {
    const { lobbyId } = useParams<{ lobbyId: string }>();
    const navigate = useNavigate();
    const { loggedInUser } = useSecurity();
    const { mutate: leaveLobby } = useLeaveLobby();
    const { mutate: joinLobby } = useJoinLobby();
    const { mutate: toggleReady } = useToggleReady();
    const { mutate: startGame } = useStartGame();
    const { data: allLobbies = [] } = useAvailableLobbies();

    const { data: lobby, isLoading, error } = useQuery({
        queryKey: ['lobby', lobbyId],
        queryFn: () => lobbyService.getLobbyDetails(lobbyId!),
        enabled: !!lobbyId,
        refetchInterval: 2000,
        refetchIntervalInBackground: true
    });

    const { game } = useGetGame(lobby?.gameId);

    const currentPlayer = lobby?.players.find((p) => p.playerId === loggedInUser?.id);
    //bolean
    const isPlayerInLobby = !!currentPlayer;
    const isHost = loggedInUser?.id === lobby?.host;
    const allNonHostPlayersReady = lobby?.players.filter(p => p.playerId !== lobby.host).every(p => p.isReady) ?? false;
    const canStartGame = isHost && (lobby?.players.length ?? 0) >= 2 && lobby?.state === 'WAITING' && allNonHostPlayersReady;

    useEffect(() => {
        if (lobby?.state === 'IN_PROGRESS' && lobbyId && isPlayerInLobby) {
            navigate(`/match/${lobbyId}`);
        }
    }, [lobby?.state, lobbyId, navigate, isPlayerInLobby]);

    if (!loggedInUser?.id) {
        console.error('User not logged in');
        return null;
    }

    if (isLoading) {
        return <LobbyDetailFallback />;
    }

    if (error || !lobby) {
        return <ErrorFallback />;
    }

    const handleJoinLobby = () => {
        if (!lobbyId || !loggedInUser?.id) return;

        const currentLobby = allLobbies.find(l =>
            l.players.some(player => player.playerId === loggedInUser.id)
        );

        if (currentLobby && currentLobby.id !== lobbyId) {
            leaveLobby({ playerId: loggedInUser.id, lobbyId: currentLobby.id }, {
                onSuccess: () => {
                    joinLobby({ playerId: loggedInUser.id, lobbyId }, {
                        onSuccess: () => {
                        },
                    });
                },
            });
        } else {
            joinLobby({ playerId: loggedInUser.id, lobbyId }, {
                onSuccess: () => {
                },
            });
        }
    };

    const handleToggleReady = () => {
        if (lobbyId && loggedInUser?.id) {
            const newReadyState = !currentPlayer?.isReady;

            toggleReady({
                playerId: loggedInUser.id,
                lobbyId,
                ready: newReadyState
            });
        }
    };

    const handleLeaveLobby = () => {
        if (lobbyId) {
            leaveLobby({ playerId: loggedInUser?.id, lobbyId }, {
                onSuccess: () => {
                    navigate('/lobby');
                },
            });
        }
    };

    const handleStartGame = () => {
        if (lobbyId && loggedInUser?.id) {
            handleToggleReady()

            startGame({ playerId: loggedInUser.id, lobbyId });
        }
    };

    return (
        <Box sx={{ p: 4, maxWidth: 1200, mx: 'auto' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Box>
                    <Typography variant="h4" component="h1" sx={{ fontWeight: 600, mb: 1 }}>
                        {game?.name}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Lobby ID: {lobby.id.substring(0, 8)}...
                    </Typography>
                </Box>
                <Chip
                    label={lobby.state}
                    color={lobby.state === 'WAITING' ? 'success' : lobby.state === 'IN_PROGRESS' ? 'warning' : 'default'}
                    sx={{ fontSize: '1rem', px: 2, py: 2.5 }}
                />
            </Box>

            <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                <Paper sx={{ flex: 1, minWidth: 300, p: 3 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            Players ({lobby.players.length}/{game?.maxPlayers})
                        </Typography>
                        {isHost && (
                            <Chip label="You're the host" color="primary" size="small" />
                        )}
                    </Box>

                    <Divider sx={{ mb: 2 }} />

                    <List>
                        {lobby.players.map((player, index) => {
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
                                        <Avatar
                                            alt={player.userName}
                                            src={player.profilePicture}
                                        />
                                    </ListItemAvatar>
                                    <ListItemText
                                        primary={
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                                                <Typography variant="body1">
                                                    {player.userName}
                                                </Typography>
                                                {isCurrentPlayer && (
                                                    <Chip label="You" size="small" color="info" />
                                                )}
                                                {isPlayerHost && (
                                                    <Chip label="Host" size="small" color="warning" />
                                                )}

                                                {!isPlayerHost && (
                                                    player.isReady ? (
                                                        <Chip label="Ready" size="small" color="success" />
                                                    ) : (
                                                        <Chip label="Not Ready" size="small" variant="outlined" />
                                                    )
                                                )}
                                            </Box>
                                        }
                                        secondary={`Joined ${index === 0 ? 'first' : `${index + 1}${index === 1 ? 'nd' : index === 2 ? 'rd' : 'th'}`}`}
                                    />
                                </ListItem>
                            );
                        })}
                    </List>

                    {lobby.players.length < game?.maxPlayers! && (
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 2, textAlign: 'center' }}>
                            Waiting for {game?.maxPlayers! - lobby.players.length} more player(s)...
                        </Typography>
                    )}
                </Paper>

                <Paper sx={{ flex: 1, minWidth: 300, p: 3 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                        Lobby Info
                    </Typography>

                    <Divider sx={{ mb: 2 }} />

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <Box>
                            <Typography variant="caption" color="text.secondary">
                                Game
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                {game?.name}
                            </Typography>
                        </Box>

                        <Box>
                            <Typography variant="caption" color="text.secondary">
                                Status
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                {lobby.state === 'WAITING' && 'Waiting for players'}
                                {lobby.state === 'READY' && 'Ready to start'}
                                {lobby.state === 'IN_PROGRESS' && 'Game in progress'}
                                {lobby.state === 'FINISHED' && 'Game finished'}
                            </Typography>
                        </Box>

                        <Box>
                            <Typography variant="caption" color="text.secondary">
                                Host
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                {lobby.players.find((p) => p.playerId === lobby.host)?.userName}
                            </Typography>
                        </Box>
                    </Box>

                    <Divider sx={{ my: 3 }} />

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        {isPlayerInLobby ? (
                            <>
                                {lobby.state === 'WAITING' ? (

                                    <>
                                        {isHost ? (
                                            <Button
                                                variant="contained"
                                                color="success"
                                                size="large"
                                                startIcon={<PlayArrowIcon />}
                                                onClick={handleStartGame}
                                                disabled={!canStartGame}
                                                fullWidth
                                            >
                                                {lobby.players.length < 2
                                                    ? `Need ${2 - lobby.players.length} more player(s)`
                                                    : !allNonHostPlayersReady
                                                        ? 'Waiting for players to ready up...'
                                                        : 'Start Game'}
                                            </Button>
                                        ) : (
                                            <Button
                                                variant="contained"
                                                color={currentPlayer?.isReady ? 'secondary' : 'primary'}
                                                size="large"
                                                onClick={handleToggleReady}
                                                fullWidth
                                            >
                                                {currentPlayer?.isReady ? 'Unready' : 'Ready Up'}
                                            </Button>
                                        )}
                                    </>
                                ) : lobby.state === 'IN_PROGRESS' ? (

                                    <Button
                                        variant="contained"
                                        color="primary"
                                        size="large"
                                        startIcon={<PlayArrowIcon />}
                                        onClick={() => navigate(`/match/${lobbyId}`)}
                                        fullWidth
                                    >
                                        View Game
                                    </Button>
                                ) : null}

                                <Button
                                    variant="outlined"
                                    color="error"
                                    size="large"
                                    startIcon={<ExitToAppIcon />}
                                    onClick={handleLeaveLobby}
                                    fullWidth
                                >
                                    Leave Lobby
                                </Button>
                            </>
                        ) : (
                            <Button
                                variant="contained"
                                color="primary"
                                size="large"
                                onClick={handleJoinLobby}
                                disabled={lobby.players.length >= (game?.maxPlayers ?? 0)}
                                fullWidth
                            >
                                {lobby.players.length >= (game?.maxPlayers ?? 0) ? 'Lobby Full' : 'Join Lobby'}
                            </Button>
                        )}
                    </Box>
                </Paper>
            </Box>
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
                    Failed to load lobby details. The lobby may not exist or you don't have access.
                </Typography>
            </Alert>
            <Button variant="contained" onClick={() => navigate('/lobby')}>
                Back to Lobbies
            </Button>
        </Box>
    );
}

function LobbyDetailFallback() {
    return (
        <Box sx={{ p: 4, maxWidth: 1200, mx: 'auto' }}>
            <Skeleton variant="text" width={300} height={60} sx={{ mb: 4 }} />
            <Box sx={{ display: 'flex', gap: 3 }}>
                <Skeleton variant="rounded" width="50%" height={400} />
                <Skeleton variant="rounded" width="50%" height={400} />
            </Box>
        </Box>
    );
}
