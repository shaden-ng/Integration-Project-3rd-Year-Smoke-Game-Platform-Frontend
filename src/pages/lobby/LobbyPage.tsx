import { Suspense, useState } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { useNavigate } from 'react-router';
import {
    Alert,
    Box,
    Grid,
    Skeleton,
    Typography,
} from '@mui/material';
import { LobbyView } from '../../components/views/LobbyView.tsx';
import { LobbyDialog } from "../../components/dialogs/LobbyDialog.tsx";
import {
    useAvailableLobbies,
    usePlayerLobbies,
    useCreateLobby,
    useJoinLobby,
    useLeaveLobby, usePlayerInProgressLobby,
} from '../../hooks/useLobby.ts';
import { usePlayerLibrary } from '../../hooks/useLibrary.ts';
import { useSecurity } from "../../hooks/useSecurity.ts";
import { useGetAllGames } from "../../hooks/useGames.ts";
import {LobbyCard} from "../../components/cards/LobbyCard.tsx";
import {useLobbyConfirmations} from "../../hooks/useLobbyConfirmations.ts";
import type {Lobby} from "../../model/Lobby.ts";
import {ConfirmationDialog} from "../../components/dialogs/ConfirmationDialog.tsx";

export function LobbyPage() {
    return (
        <ErrorBoundary fallback={<ErrorFallback />}>
            <Suspense fallback={<LobbyFallback />}>
                <LobbyPageContent />
            </Suspense>
        </ErrorBoundary>
    );
}

function LobbyPageContent() {
    const navigate = useNavigate();
    const { loggedInUser } = useSecurity();
    const [createDialogOpen, setCreateDialogOpen] = useState(false);

    const { data: availableLobbies = [], isLoading, refetch } = useAvailableLobbies();
    const { data: playerLobbies = [] } = usePlayerLobbies(loggedInUser?.id);
    const { data: libraryItems = [] } = usePlayerLibrary();
    const { games } = useGetAllGames();
    const { mutate: createLobbyMutation } = useCreateLobby();
    const { mutate: joinLobby } = useJoinLobby();
    const { mutate: leaveLobby } = useLeaveLobby();
    const { data: lobbyInProgress  } = usePlayerInProgressLobby(loggedInUser?.id);

    const game = games.find(g => g.id === lobbyInProgress?.gameId);
    const currentLobby = playerLobbies.find(lobby => lobby.state === 'WAITING');

    const {
        confirmation,
        requestConfirmation,
        clearConfirmation,
        getConfirmationProps,
        needsConfirmation,
    } = useLobbyConfirmations(currentLobby, lobbyInProgress);

    const [pendingAction, setPendingAction] = useState<{
        type: 'create' | 'join';
        gameId?: string;
        lobbyId?: string;
    } | null>(null);

    if (!loggedInUser?.id) {
        return null;
    }

    const availableGames = libraryItems
        .filter(item => !item.isAvailable)
        .map(item => ({
            id: item.gameId,
            name: item.gameName,
        }));

    // so that you can only see lobbies of games you own
    const ownedGameIds = new Set(
        libraryItems
            .filter(item => !item.isAvailable)
            .map(item => item.gameId)
    );

    const allLobbiesMap = new Map<string, Lobby>();
    availableLobbies
        .filter(lobby => ownedGameIds.has(lobby.gameId))
        .forEach(lobby => allLobbiesMap.set(lobby.id, lobby));
    playerLobbies.forEach(lobby => allLobbiesMap.set(lobby.id, lobby));
    const lobbies = Array.from(allLobbiesMap.values());

    const handleOpenCreateDialog = () => {
        setCreateDialogOpen(true);
    };

    const handleCreateLobby = (gameId: string) => {
        if (needsConfirmation('create')) {
            setPendingAction({ type: 'create', gameId });
            requestConfirmation('create');
        } else {
            executeCreateLobby(gameId);
        }
    };

    const executeCreateLobby = (gameId: string) => {
        const lobbyToLeave = currentLobby || lobbyInProgress;

        if (lobbyToLeave) {
            leaveLobby(
                { playerId: loggedInUser.id, lobbyId: lobbyToLeave.id },
                {
                    onSuccess: () => {
                        createLobbyMutation(
                            { playerId: loggedInUser.id, gameId },
                            {
                                onSuccess: (lobby) => {
                                    setCreateDialogOpen(false);
                                    navigate(`/lobby/${lobby.id}`);
                                },
                            }
                        );
                    },
                }
            );
        } else {
            createLobbyMutation(
                { playerId: loggedInUser.id, gameId },
                {
                    onSuccess: (lobby) => {
                        setCreateDialogOpen(false);
                        navigate(`/lobby/${lobby.id}`);
                    },
                }
            );
        }
    };

    const handleJoinLobby = (lobbyId: string) => {

        const isAlreadyInLobby = currentLobby?.id === lobbyId || lobbyInProgress?.id === lobbyId;

        if (isAlreadyInLobby) {
            navigate(`/lobby/${lobbyId}`);
            return;
        }

        if (needsConfirmation('join')) {
            setPendingAction({ type: 'join', lobbyId });
            requestConfirmation('join');
        } else {
            executeJoinLobby(lobbyId);
        }
    };

    const executeJoinLobby = (lobbyId: string) => {
        const lobbyToLeave = currentLobby || lobbyInProgress;

        if (lobbyToLeave && lobbyToLeave.id !== lobbyId) {
            leaveLobby(
                { playerId: loggedInUser.id, lobbyId: lobbyToLeave.id },
                {
                    onSuccess: () => {
                        joinLobby(
                            { playerId: loggedInUser.id, lobbyId },
                            {
                                onSuccess: () => {
                                    navigate(`/lobby/${lobbyId}`);
                                },
                            }
                        );
                    },
                }
            );
        } else {
            joinLobby(
                { playerId: loggedInUser.id, lobbyId },
                {
                    onSuccess: () => {
                        navigate(`/lobby/${lobbyId}`);
                    },
                }
            );
        }
    };

    const handleConfirmAction = () => {
        if (pendingAction) {
            if (pendingAction.type === 'create' && pendingAction.gameId) {
                executeCreateLobby(pendingAction.gameId);
            } else if (pendingAction.type === 'join' && pendingAction.lobbyId) {
                executeJoinLobby(pendingAction.lobbyId);
            }
        }

        setPendingAction(null);
        clearConfirmation();
        setCreateDialogOpen(false);
    };

    const handleCancelConfirmation = () => {
        setPendingAction(null);
        clearConfirmation();
    };

    const confirmationProps = getConfirmationProps();

    if (isLoading) {
        return <LobbyFallback />;
    }

    return (
        <>
            <Box sx={{ p: 4 , mb: -2}}>
                {lobbyInProgress && game && (

                    <Box sx={{ mb: 4 }}>
                        <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
                            Your Active Match
                        </Typography>
                        <Grid container spacing={3}>

                            <Grid key={lobbyInProgress.id}>

                                <LobbyCard
                                    game={game}
                                    lobby={lobbyInProgress}
                                    onJoin={() => navigate(`/lobby/${lobbyInProgress.id}`)}
                                />
                            </Grid>

                        </Grid>
                    </Box>
                )}
            </Box>

            <LobbyView
                lobbies={lobbies}
                games={games}
                onRefresh={refetch}
                onCreateLobby={handleOpenCreateDialog}
                onJoinLobby={handleJoinLobby}
            />

            <LobbyDialog
                open={createDialogOpen}
                onClose={() => setCreateDialogOpen(false)}
                onConfirm={handleCreateLobby}
                availableGames={availableGames}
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
    return (
        <Box display="flex" alignItems="center">
            <img src="/src/assets/images/errorImage.png" alt="Something Went Wrong"
                 style={{ maxHeight: 800, marginLeft: 200 }} />

            <Alert severity="error" variant={"standard"}>
                <Typography variant={"body1"}>
                    Couldn't Get Games. (Server Might Be Down)
                </Typography>
            </Alert>
        </Box>
    );
}

function LobbyFallback() {
    return (
        <Box display="flex" flexDirection="column" gap={2} justifyContent="center" flexWrap="wrap"
             sx={{ minHeight: 250 }}>
            {Array.from({ length: 3 }).map((_, i) => (
                <Box key={i} sx={{ width: 260 }}>
                    <Skeleton variant="rounded" width={260} height={80} />
                </Box>
            ))}
        </Box>
    );
}
