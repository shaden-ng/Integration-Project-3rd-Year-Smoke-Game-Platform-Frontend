import { Suspense, useEffect } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { useNavigate, useParams } from 'react-router';
import {
    Alert,
    Box,
    Button,
    Skeleton,
    Typography,
} from '@mui/material';
import { LobbyDetailView } from '../components/views/LobbyDetailView';
import { useQuery } from '@tanstack/react-query';
import { useSecurity } from '../hooks/useSecurity';
import { useLeaveLobby, useJoinLobby, useAvailableLobbies, useToggleReady, useStartGame } from '../hooks/useLobby';
import * as lobbyService from '../services/lobbyService';
import { useGetGame } from "../hooks/useGames.ts";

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

    if (error || !lobby || !game) {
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
                    joinLobby({ playerId: loggedInUser.id, lobbyId });
                },
            });
        } else {
            joinLobby({ playerId: loggedInUser.id, lobbyId });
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
            handleToggleReady();
            startGame({ playerId: loggedInUser.id, lobbyId });
        }
    };

    const handleViewGame = () => {
        navigate(`/match/${lobbyId}`);
    };

    return (
        <LobbyDetailView
            lobby={lobby}
            game={game}
            currentUserId={loggedInUser.id}
            isPlayerInLobby={isPlayerInLobby}
            isHost={isHost}
            canStartGame={canStartGame}
            currentPlayerReady={currentPlayer?.isReady ?? false}
            onJoinLobby={handleJoinLobby}
            onLeaveLobby={handleLeaveLobby}
            onToggleReady={handleToggleReady}
            onStartGame={handleStartGame}
            onViewGame={handleViewGame}
        />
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
