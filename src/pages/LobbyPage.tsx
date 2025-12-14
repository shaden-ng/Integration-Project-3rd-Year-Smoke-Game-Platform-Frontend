import { Suspense, useState } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { useNavigate } from 'react-router';
import {
    Alert,
    Box,
    Button,
    Skeleton,
    Typography,
    Paper,
    Grid,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RefreshIcon from '@mui/icons-material/Refresh';
import {
    useAvailableLobbies,
    useCreateLobby,
    useJoinLobby,
    useLeaveLobby,
} from '../hooks/useLobby';
import { usePlayerLibrary } from '../hooks/useLibrary';
import { LobbyCard } from '../components/cards/LobbyCard';
import {LobbyDialog} from "../components/dialogs/LobbyDialog.tsx";
import {useSecurity} from "../hooks/useSecurity.ts";
import {useGetAllGames} from "../hooks/useGames.ts";

export function LobbyPage() {
    return (
        <ErrorBoundary fallback={<ErrorFallback />}>
            <Suspense fallback={<LobbyFallback />}>
                <LobbyPageContent />
            </Suspense>
        </ErrorBoundary>
    );
}
//TODO I should make this a view
function LobbyPageContent() {
    const navigate = useNavigate();
    const [createDialogOpen, setCreateDialogOpen] = useState(false);

    const { data: lobbies = [], isLoading, refetch } = useAvailableLobbies();
    const { data: libraryItems = [] } = usePlayerLibrary();
    const { games } = useGetAllGames();
    const { mutate: createLobbyMutation } = useCreateLobby();
    const { mutate: joinLobby } = useJoinLobby();
    const { mutate: leaveLobby } = useLeaveLobby();
    const {loggedInUser} = useSecurity();

    if (!loggedInUser?.id) {
        console.error('User not logged in');
        return;
    }
    //TODO mag dit?
    const availableGames = libraryItems
        .filter(item => !item.isAvailable)
        .map(item => ({
            id: item.gameId,
            name: item.gameName,
        }));

    const handleCreateLobby = (gameId: string) => {
        if (!loggedInUser?.id) return;

        const currentLobby = lobbies.find(lobby =>
            lobby.players.some(player => player.playerId === loggedInUser.id)
        );

        if (currentLobby) {
            leaveLobby({ playerId: loggedInUser.id, lobbyId: currentLobby.id }, {
                onSuccess: () => {
                    createLobbyMutation(
                        { playerId: loggedInUser.id, gameId },
                        {
                            onSuccess: (lobby) => {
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
                        navigate(`/lobby/${lobby.id}`);
                    },
                }
            );
        }
    };
    const handleJoinLobby = (lobbyId: string) => {
        if (!loggedInUser?.id) return;

        const currentLobby = lobbies.find(lobby =>
            lobby.players.some(player => player.playerId === loggedInUser.id)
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
        <Box sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
                    Game Lobbies
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <Button
                        variant="outlined"
                        startIcon={<RefreshIcon />}
                        onClick={() => refetch()}
                    >
                        Refresh
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => setCreateDialogOpen(true)}
                    >
                        Create Lobby
                    </Button>
                </Box>
            </Box>

            {lobbies.length === 0 ? (
                <Paper
                    sx={{
                        p: 6,
                        textAlign: 'center',
                        backgroundColor: 'background.default',
                    }}
                >
                    <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
                        No active lobbies
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                        Be the first to create a lobby and invite others to join!
                    </Typography>
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => setCreateDialogOpen(true)}
                    >
                        Create First Lobby
                    </Button>
                </Paper>
            ) : (
                <Grid container spacing={3}>
                    {lobbies.map((lobby) => {
                        const game = games.find(g => g.id === lobby.gameId);

                        if (!game) {
                            return null;
                        }

                        return (
                            <Grid key={lobby.id}>
                                <LobbyCard game={game} lobby={lobby} onJoin={handleJoinLobby} />
                            </Grid>
                        );
                    })
                    }
                </Grid>

            )}

            <LobbyDialog
                open={createDialogOpen}
                onClose={() => setCreateDialogOpen(false)}
                onConfirm={handleCreateLobby}
                availableGames={availableGames}
            />
        </Box>
    );
}

function ErrorFallback() {
    return (
        <Box display="flex" alignItems="center">
            <img src="/src/assets/images/errorImage.png" alt="Something Went Wrong"
                 style={{maxHeight: 800, marginLeft: 200}}/>

            <Alert severity="error" variant={"standard"}>
                <Typography variant={"body1"}
                >
                    Couldn't Get Games. (Server Might Be Down)
                </Typography>
            </Alert>
        </Box>
    )
}

function LobbyFallback() { //TODO
    return (
        <Box display="flex" flexDirection="column" gap={2} justifyContent="center" flexWrap="wrap"
             sx={{minHeight: 250}}>
            {Array.from({length: 3}).map((_, i) => (
                <Box key={i} sx={{width: 260}}>
                    <Skeleton variant="rounded" width={260} height={80}/>
                </Box>
            ))}
        </Box>
    )
}