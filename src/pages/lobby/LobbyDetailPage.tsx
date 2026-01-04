import {Suspense, useEffect, useState} from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { useNavigate, useParams } from 'react-router';
import {
    Alert,
    Box,
    Button,
    CircularProgress,
    Skeleton,
    Typography,
} from '@mui/material';
import {
    useAvailableLobbies,
    useJoinLobby,
    useLeaveLobby,
    useLobbyDetails,
    useStartGame,
    useToggleReady
} from "../../hooks/useLobby.ts";
import {useSecurity} from "../../hooks/useSecurity.ts";
import {useWaitForGame} from "../../hooks/useWaitForGame.ts";
import {useLobbyChatRoom} from "../../hooks/useChat.ts";
import {useGetGame} from "../../hooks/useGames.ts";
import {useLobbyConfirmations} from "../../hooks/useLobbyConfirmations.ts";
import {getLobbyMatch} from "../../services/lobbyService.ts";
import {LobbyDetailView} from "../../components/views/LobbyDetailView.tsx";
import {ConfirmationDialog} from "../../components/dialogs/ConfirmationDialog.tsx";
import { PlayerType } from '../../model/LobbyPlayer';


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
    const { waitForGameAndNavigate } = useWaitForGame();
    const [isLeavingLobby, setIsLeavingLobby] = useState(false);
    const [hasAttemptedTransition, setHasAttemptedTransition] = useState(false);
    const { data: chatRoom } = useLobbyChatRoom(lobbyId);


    const { lobby, isLoading, isError } = useLobbyDetails(lobbyId!, !isLeavingLobby);

    const { game } = useGetGame(lobby?.gameId);

    const currentPlayer = lobby?.players.find((p: { playerId: string | undefined; }) => p.playerId === loggedInUser?.id);
    const isPlayerInLobby = !!currentPlayer;
    const isHost = loggedInUser?.id === lobby?.host;
    const allNonHostPlayersReady = lobby?.players.filter((p: { playerId: any; }) => p.playerId !== lobby.host).every(p => p.isReady) ?? false;

    const currentLobby = allLobbies.find(l =>
        l.players.some(player => player.playerId === loggedInUser?.id)
    );
    const currentMatch = lobby?.state === 'IN_PROGRESS' ? lobby : undefined;

    const {
        confirmation,
        requestConfirmation,
        clearConfirmation,
        getConfirmationProps,
        needsConfirmation,
    } = useLobbyConfirmations(currentLobby, currentMatch);

    const [pendingAction, setPendingAction] = useState<{
        type: 'join' | 'leave';
    } | null>(null);

    const [isStartingGame, setIsStartingGame] = useState(false);
    const [aiTimeoutElapsed, setAiTimeoutElapsed] = useState(false);

    // useEffect(() => {
    //     if (lobby?.state === 'IN_PROGRESS'
    //         && isPlayerInLobby
    //         && !hasAttemptedTransition
    //     ) {
    //         setHasAttemptedTransition(true);
    //         navigate(`/match/${lobbyId}`);
    //     }
    // }, [lobby?.state, isPlayerInLobby, hasAttemptedTransition]);
    // TODO voor mergen, check als dit werkt anders revert

    useEffect(() => {
        if (lobby?.state === 'IN_PROGRESS' && isPlayerInLobby && !hasAttemptedTransition) {
            setHasAttemptedTransition(true);

            getLobbyMatch(lobbyId!)
                .then(() => {
                    navigate(`/match/${lobbyId}`);
                })
                .catch(() => {
                    setIsStartingGame(true);

                    waitForGameAndNavigate(lobbyId!)
                        .then(success => {
                            if (!success) {
                                setIsStartingGame(false);
                            }
                        })
                        .catch(() => {
                            setIsStartingGame(false);
                        });
                });
        }
    }, [lobby?.state, lobbyId, isPlayerInLobby, hasAttemptedTransition, navigate, waitForGameAndNavigate]);

    useEffect(() => {
        if (isHost && lobby?.state === 'WAITING' && lobby?.players.length === 1) {
            setAiTimeoutElapsed(false);
            const timer = setTimeout(() => {
                console.log('AI timeout elapsed - enabling AI option');
                setAiTimeoutElapsed(true);
            }, 6000);

            return () => clearTimeout(timer);
        } else {
            setAiTimeoutElapsed(false);
        }
    }, [isHost, lobby?.state, lobby?.players.length]);

    if (!loggedInUser?.id || !chatRoom) {
        return null;
    }

    if (isLoading) {
        return <LobbyDetailFallback />;
    }

    if (isError || !lobby || !game) {
        return <ErrorFallback />;
    }

    const canStartGame = isHost && lobby?.state === 'WAITING' && (
        (lobby.players.length === 1 && aiTimeoutElapsed) ||
        (lobby.players.length > 1 && lobby.players.length >= game.minPlayers && allNonHostPlayersReady)
    );

    if (isStartingGame) {
        return (
            <Box
                sx={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    bgcolor: 'rgba(0, 0, 0, 0.7)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 9999,
                    gap: 2,
                }}
            >
                <CircularProgress size={60} />
                <Typography variant="h5" color="white">
                    Starting match...
                </Typography>
            </Box>
        );
    }

    const handleJoinLobby = () => {
        if (!lobbyId || !loggedInUser?.id) return;

        if (isPlayerInLobby) {
            return;
        }

        if (currentLobby && currentLobby.id !== lobbyId && needsConfirmation('join')) {
            setPendingAction({ type: 'join' });
            requestConfirmation('join', lobbyId);
        } else {
            executeJoinLobby();
        }
    };

    const executeJoinLobby = () => {
        if (!lobbyId || !loggedInUser?.id) return;

        if (isPlayerInLobby) {
            return;
        }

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
        if (lobby?.state === 'IN_PROGRESS') {
            setPendingAction({ type: 'leave' });
            requestConfirmation('abandon-match');
        } else if (needsConfirmation('leave')) {
            setPendingAction({ type: 'leave' });
            requestConfirmation('leave');
        } else {
            executeLeaveLobby();
        }
    };

    const executeLeaveLobby = () => {
        if (lobbyId && loggedInUser?.id) {
            setIsLeavingLobby(true);

            leaveLobby(
                { playerId: loggedInUser.id, lobbyId },
                {
                    onSuccess: () => {
                        navigate('/lobby');
                    },
                    onError: (error) => {
                        console.error('Failed to leave lobby:', error);
                        setIsLeavingLobby(false);
                    }
                }
            );
        }
    };

    const handleStartGame = () => {
        if (lobbyId && loggedInUser?.id && lobby) {
            setIsStartingGame(true);

            const playerTypes = lobby.players.map(player =>
                player.playerType || PlayerType.HUMAN
            );

            toggleReady(
                {
                    playerId: loggedInUser.id,
                    lobbyId,
                    ready: true
                },
                {
                    onSuccess: () => {

                        setTimeout(() => {
                            startGame(
                                { playerId: loggedInUser.id, lobbyId, playerTypes },
                                {
                                    onSuccess: () => {

                                    },
                                    onError: (error) => {
                                        console.error('Failed to start game:', error);
                                        setIsStartingGame(false);
                                    }
                                }
                            );
                        }, 500);
                    },
                    onError: (error) => {
                        console.error('Failed to mark host as ready:', error);
                        setIsStartingGame(false);
                    }
                }
            );
        }
    };

    const handleViewGame = () => {
        navigate(`/match/${lobbyId}`);
    };

    const handleConfirmAction = () => {
        if (pendingAction) {
            if (pendingAction.type === 'join') {
                executeJoinLobby();
            } else if (pendingAction.type === 'leave') {
                executeLeaveLobby();
            }
        }

        setPendingAction(null);
        clearConfirmation();
    };

    const handleCancelConfirmation = () => {
        setPendingAction(null);
        clearConfirmation();
    };

    const confirmationProps = getConfirmationProps();

    return (
        <>

            <LobbyDetailView
                lobby={lobby}
                game={game}
                chatRoom={chatRoom}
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

            {confirmationProps && (
                <ConfirmationDialog
                    open={!!confirmation.type}
                    {...confirmationProps}
                    onConfirm={handleConfirmAction}
                    onCancel={handleCancelConfirmation}
                />
            )}

        </>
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