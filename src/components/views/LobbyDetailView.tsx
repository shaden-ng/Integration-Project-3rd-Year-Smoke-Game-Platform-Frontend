import {
    Box,
    Button,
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
import type { Lobby } from '../../model/Lobby';
import type { Game } from '../../model/Game';
import SportsEsportsIcon from "@mui/icons-material/SportsEsports";
import {ChatBox} from "../panels/ChatBox.tsx";
import type {ChatRoom} from "../../model/Chatroom.ts";

type LobbyDetailViewProps = {
    lobby: Lobby;
    game: Game;
    chatRoom: ChatRoom;
    currentUserId: string;
    isPlayerInLobby: boolean;
    isHost: boolean;
    canStartGame: boolean;
    currentPlayerReady: boolean;
    onJoinLobby: () => void;
    onLeaveLobby: () => void;
    onToggleReady: () => void;
    onStartGame: () => void;
    onViewGame: () => void;
};

export function LobbyDetailView({
    lobby,
    game,
    chatRoom,
    currentUserId,
    isPlayerInLobby,
    isHost,
    canStartGame,
    currentPlayerReady,
    onJoinLobby,
    onLeaveLobby,
    onToggleReady,
    onStartGame,
    onViewGame,
}: LobbyDetailViewProps) {
    const allNonHostPlayersReady = lobby.players.filter(p => p.playerId !== lobby.host).every(p => p.isReady);

    return (
        <Box sx={{ p: 4, maxWidth: 1200, mx: 'auto' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Box>
                    <Typography variant="h4" component="h1" sx={{ fontWeight: 600, mb: 1 }}>
                        {game.name}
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
                            Players ({lobby.players.length}/{game.maxPlayers})
                        </Typography>
                        {isHost && (
                            <Chip label="You're the host" color="primary" size="small" />
                        )}
                    </Box>

                    <Divider sx={{ mb: 2 }} />

                    <List>
                        {lobby.players.map((player, index) => {
                            const isCurrentPlayer = player.playerId === currentUserId;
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

                    {lobby.players.length < game.maxPlayers && (
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 2, textAlign: 'center' }}>
                            Waiting for {game.maxPlayers - lobby.players.length} more player(s)...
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
                                {game.name}
                            </Typography>
                        </Box>

                        <Box>
                            <Typography variant="caption" color="text.secondary">
                                Status
                            </Typography>
                            <Box sx={{ mt: 0.5 }}>
                                {lobby.state === 'WAITING' && (
                                    <Chip label="Waiting for players" color="default" />
                                )}
                                {lobby.state === 'READY' && (
                                    <Chip label="Players are ready!" color="info" />
                                )}
                                {lobby.state === 'IN_PROGRESS' && (
                                    <Chip
                                        label="Game in progress"
                                        color="success"
                                        icon={<SportsEsportsIcon />}
                                    />
                                )}
                                {lobby.state === 'FINISHED' && (
                                    <Chip label="Game finished" color="default" />
                                )}
                            </Box>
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
                                                onClick={onStartGame}
                                                disabled={!canStartGame}
                                                fullWidth
                                            >
                                                {lobby.players.length < 2
                                                    ? `Need ${2 - lobby.players.length} more player(s)`
                                                    : !allNonHostPlayersReady
                                                        ? 'Waiting for players to ready up...'
                                                        : 'Start Game'}
                                            </Button>
                                            // <Button
                                            //     variant="contained"
                                            //     color="success"
                                            //     size="large"
                                            //     startIcon={<PlayArrowIcon />}
                                            //     onClick={onStartGame}
                                            //     disabled={!canStartGame}
                                            //     fullWidth
                                            // >
                                            //     {!allNonHostPlayersReady
                                            //         ? 'Waiting for players to ready up...'
                                            //         : lobby.players.length === 1
                                            //             ? 'Start Game Vs Ai'
                                            //             : 'Start Game'
                                            //     }
                                            // </Button>
                                        ) : (
                                            <Button
                                                variant="contained"
                                                color={currentPlayerReady ? 'secondary' : 'primary'}
                                                size="large"
                                                onClick={onToggleReady}
                                                fullWidth
                                            >
                                                {currentPlayerReady ? 'Unready' : 'Ready Up'}
                                            </Button>
                                        )}
                                    </>
                                ) : lobby.state === 'IN_PROGRESS' ? (
                                    <Button
                                        variant="contained"
                                        color="primary"
                                        size="large"
                                        startIcon={<PlayArrowIcon />}
                                        onClick={onViewGame}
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
                                    onClick={onLeaveLobby}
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
                                onClick={onJoinLobby}
                                disabled={lobby.players.length >= game.maxPlayers}
                                fullWidth
                            >
                                {lobby.players.length >= game.maxPlayers ? 'Lobby Full' : 'Join Lobby'}
                            </Button>
                        )}
                    </Box>
                </Paper>
            </Box>

            {isPlayerInLobby && chatRoom && (
                <Paper
                    sx={{
                        mt: 3,
                        height: 450,
                        p: 0,
                        display: 'flex',
                        overflow: 'hidden',
                        width: '49%',
                        ml: 39
                    }}
                >
                    <ChatBox
                        chatRoomId={chatRoom.id}
                        title="Lobby Chat"
                    />
                </Paper>
            )}
        </Box>
    );
}
