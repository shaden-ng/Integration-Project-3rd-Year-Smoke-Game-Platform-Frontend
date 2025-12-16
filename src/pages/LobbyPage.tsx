import { Suspense, useState } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { useNavigate } from 'react-router';
import {
    Alert,
    Box,
    Skeleton,
    Typography,
} from '@mui/material';
import { LobbyView } from '../components/views/LobbyView';
import { LobbyDialog } from "../components/dialogs/LobbyDialog.tsx";
import {
    useAvailableLobbies,
    usePlayerLobbies,
    useCreateLobby,
    useJoinLobby,
    useLeaveLobby,
} from '../hooks/useLobby';
import { usePlayerLibrary } from '../hooks/useLibrary';
import { useSecurity } from "../hooks/useSecurity.ts";
import { useGetAllGames } from "../hooks/useGames.ts";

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

    const ownedGameIds = new Set(libraryItems.map(item => item.gameId));

    const allLobbiesMap = new Map();
    [...playerLobbies, ...availableLobbies].forEach(lobby => {
        if (ownedGameIds.has(lobby.gameId)) {
            allLobbiesMap.set(lobby.id, lobby);
        }
    });
    const lobbies = Array.from(allLobbiesMap.values());

    if (!loggedInUser?.id) {
        console.error('User not logged in');
        return null;
    }

    const availableGames = libraryItems
        .filter(item => !item.isAvailable)
        .map(item => ({
            id: item.gameId,
            name: item.gameName,
        }));

    const handleOpenCreateDialog = () => {
        setCreateDialogOpen(true);
    };

    const handleCreateLobby = (gameId: string) => {
        if (!loggedInUser?.id) return;

        const currentLobby = lobbies.find(lobby =>
            lobby.players.some((player: { playerId: string; }) => player.playerId === loggedInUser.id)
        );

        if (currentLobby) {
            leaveLobby({ playerId: loggedInUser.id, lobbyId: currentLobby.id }, {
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
            });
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
        if (!loggedInUser?.id) return;

        const currentLobby = lobbies.find(lobby =>
            lobby.players.some((player: { playerId: string; }) => player.playerId === loggedInUser.id)
        );

        if (currentLobby && currentLobby.id !== lobbyId) {
            leaveLobby({ playerId: loggedInUser.id, lobbyId: currentLobby.id }, {
                onSuccess: () => {
                    joinLobby({ playerId: loggedInUser.id, lobbyId }, {
                        onSuccess: () => {
                            navigate(`/lobby/${lobbyId}`);
                        },
                    });
                },
            });
        } else {
            joinLobby({ playerId: loggedInUser.id, lobbyId }, {
                onSuccess: () => {
                    navigate(`/lobby/${lobbyId}`);
                },
            });
        }
    };

    if (isLoading) {
        return <LobbyFallback />;
    }

    return (
        <>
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
