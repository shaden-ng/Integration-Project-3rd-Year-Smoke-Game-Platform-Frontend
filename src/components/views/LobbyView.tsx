import {
    Box,
    Button,
    Typography,
    Paper,
    Grid,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RefreshIcon from '@mui/icons-material/Refresh';
import { LobbyCard } from '../cards/LobbyCard';
import type { Lobby } from '../../model/Lobby';
import type { Game } from '../../model/Game';

type LobbyViewProps = {
    lobbies: Lobby[];
    games: Game[];
    onRefresh: () => void;
    onCreateLobby: () => void;
    onJoinLobby: (lobbyId: string) => void;
};

export function LobbyView({
    lobbies,
    games,
    onRefresh,
    onCreateLobby,
    onJoinLobby,
}: LobbyViewProps) {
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
                        onClick={onRefresh}
                    >
                        Refresh
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={onCreateLobby}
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
                        backgroundColor: '#9db4c4',
                        border: 'black 2px solid'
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
                        onClick={onCreateLobby}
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
                                <LobbyCard game={game} lobby={lobby} onJoin={onJoinLobby} />
                            </Grid>
                        );
                    })}
                </Grid>
            )}
        </Box>
    );
}
