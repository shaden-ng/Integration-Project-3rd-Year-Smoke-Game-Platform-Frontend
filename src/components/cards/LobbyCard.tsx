import {
    Card,
    CardContent,
    Box,
    Typography,
    Button,
    Avatar,
    AvatarGroup,
    Chip,
    Skeleton,
} from '@mui/material';
import GroupIcon from '@mui/icons-material/Group';
import PersonIcon from '@mui/icons-material/Person';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import type { Lobby } from '../../model/Lobby';
import type {Game} from "../../model/Game.ts";
import { PlayerType } from '../../model/LobbyPlayer';
import { useNavigate } from "react-router";

interface LobbyCardProps {
    game: Game;
    lobby: Lobby;
    onJoin: (lobbyId: string) => void;
}

export function LobbyCard({ game, lobby, onJoin }: LobbyCardProps) {

    const isFullLobby = lobby.players.length >= game.maxPlayers;
    const navigate = useNavigate();
    const aiPlayerCount = lobby.players.filter(p => p.playerType === PlayerType.AI).length;

    if (!game) {
        return <Skeleton />;
    }

    return (
        <Card
            sx={{
                width: 350,
                height: 200,
                display: 'flex',
                flexDirection: 'column',
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 6,
                },
            }}
            onClick={() => navigate(`/lobby/${lobby.id}`)}
        >
            <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                    <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
                        {game.name}
                    </Typography>
                    <Chip
                        label={lobby.state}
                        size="small"
                        color={lobby.state === 'WAITING' ? 'success' : 'default'}
                    />
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <GroupIcon fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                        {lobby.players.length} / {game.maxPlayers} players
                    </Typography>
                    {aiPlayerCount > 0 && (
                        <Chip
                            icon={<SmartToyIcon />}
                            label={`${aiPlayerCount} AI`}
                            size="small"
                            color="secondary"
                            variant="outlined"
                        />
                    )}
                </Box>

                <AvatarGroup max={4} sx={{ justifyContent: 'flex-start', mb: 2 }}>
                    {lobby.players.map((player) => (
                        <Avatar
                            key={player.playerId}
                            alt={player.userName}
                            src={player.profilePicture}
                            sx={{ width: 32, height: 32 }}
                        />
                    ))}
                </AvatarGroup>

                <Box sx={{ mt: 'auto', display: 'flex', gap: 1, alignItems: 'center' }}>
                    <PersonIcon fontSize="small" color="action" />
                    <Typography variant="caption" color="text.secondary" sx={{ flex: 1 }}>
                        Host: {lobby.players.find(p => p.playerId === lobby.host)?.userName}
                    </Typography>
                    <Button
                        variant="contained"
                        size="small"
                        onClick={(e) => {
                            e.stopPropagation();
                            onJoin(lobby.id);
                        }}
                        disabled={isFullLobby}
                    >
                        {isFullLobby ? 'Full' : 'Join'}
                    </Button>
                </Box>
            </CardContent>
        </Card>
    );
}