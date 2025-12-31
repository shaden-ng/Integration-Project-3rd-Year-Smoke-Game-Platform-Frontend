import type { Message } from "../model/Message";
import {
    Box,
    Paper,
    Typography,
} from '@mui/material';

interface MessageBubbleProps {
    message: Message;
    isOwnMessage: boolean;
}

export function MessageBubble({message, isOwnMessage}: MessageBubbleProps) {

    if (message.isSystemMessage) {
        return (
            <Box sx={{textAlign: 'center', py: 0.5}}>
                <Typography
                    variant="caption"
                    sx={{
                        color: 'text.secondary',
                        fontStyle: 'italic',
                        backgroundColor: 'action.hover',
                        px: 2,
                        py: 0.5,
                        borderRadius: 2,
                    }}
                >
                    {message.content}
                </Typography>
            </Box>
        );
    }

    return (
        <Box
            sx={{
                display: 'flex',
                justifyContent: isOwnMessage ? 'flex-end' : 'flex-start',
            }}
        >
            <Paper
                elevation={1}
                sx={{
                    maxWidth: '70%',
                    p: 1.5,
                    backgroundColor: isOwnMessage ? 'primary.main' : 'background.paper',
                    color: isOwnMessage ? 'primary.contrastText' : 'text.primary',
                }}
            >
                {!isOwnMessage && (
                    <Typography
                        variant="caption"
                        sx={{
                            fontWeight: 'bold',
                            display: 'block',
                            mb: 0.5,
                        }}
                    >
                        {message.senderUsername}
                    </Typography>
                )}
                <Typography
                    variant="body2"
                    sx={{
                        wordWrap: 'break-word',
                        overflowWrap: 'break-word',
                        whiteSpace: 'pre-wrap'
                    }}
                >
                    {message.content}
                </Typography>
                <Typography
                    variant="caption"
                    sx={{
                        display: 'block',
                        mt: 0.5,
                        opacity: 0.7,
                        fontSize: '0.7rem',
                    }}
                >
                    {new Date(message.timestamp).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                    })}
                </Typography>
            </Paper>
        </Box>
    );
}