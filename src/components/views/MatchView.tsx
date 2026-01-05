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
    Alert,
} from '@mui/material';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import ComputerIcon from '@mui/icons-material/Computer';
import type { Lobby } from '../../model/Lobby';
import type { Game } from '../../model/Game';
import type { Match } from '../../model/Match';
import type { ChatRoom } from '../../model/Chatroom';
import { ChatBox } from '../panels/ChatBox';

type MatchViewProps = {
    lobby: Lobby;
    game: Game;
    match: Match;
    chatRoom: ChatRoom;
    currentUserId: string;
    isHost: boolean;
    gameUrl: string;
    onLeaveMatch: () => void;
};

export function MatchView({
                              lobby,
                              game,
                              match,
                              chatRoom,
                              currentUserId,
                              isHost,
                              gameUrl,
                              onLeaveMatch,
                          }: MatchViewProps) {
    const hostPlayer = lobby.players.find(p => p.playerId === lobby.host);
    const shouldShowGame = !game.isDirectUrl || isHost;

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
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    {shouldShowGame ? (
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
                    ) : (
                        <Box
                            sx={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: 3,
                                p: 4,
                                maxWidth: 500,
                            }}
                        >
                            <ComputerIcon sx={{ fontSize: 80, color: 'primary.main' }} />
                            <Typography variant="h5" sx={{ fontWeight: 600, textAlign: 'center' }}>
                                Single Screen Game
                            </Typography>
                            <Alert severity="info" sx={{ width: '100%' }}>
                                <Typography variant="body1" sx={{ mb: 1 }}>
                                    This game can only be played on one screen.
                                </Typography>
                                <Typography variant="body2">
                                    Please play on <strong>{hostPlayer?.userName}'s</strong> computer. You can use the chat to communicate with other players.
                                </Typography>
                            </Alert>
                        </Box>
                    )}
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

                <Box sx={{ flex: '0 0 40%', display: 'flex', flexDirection: 'column', borderBottom: 1, borderColor: 'divider' }}>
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
                </Box>

                <Box sx={{ flex: '1 1 60%', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
                    <ChatBox chatRoomId={chatRoom.id} title="Match Chat" />
                </Box>


                <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
                    <Button
                        variant="outlined"
                        color="error"
                        size="large"
                        startIcon={<ExitToAppIcon />}
                        onClick={onLeaveMatch}
                        fullWidth
                    >
                        Leave Match
                    </Button>
                </Box>
            </Paper>
        </Box>
    );
}
