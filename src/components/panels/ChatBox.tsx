import { useState, useRef, useEffect } from 'react';
import {
    Box,
    Paper,
    TextField,
    IconButton,
    Typography,
    Stack,
    CircularProgress,
    Alert
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { useChatMessages, useSendMessage } from '../../hooks/useChat';
import { useSecurity } from '../../hooks/useSecurity';
import {MessageBubble} from "../MessageBubble.tsx";

interface ChatBoxProps {
    chatRoomId: string;
    title?: string;
}

export function ChatBox({ chatRoomId, title = 'Chat' }: ChatBoxProps) {
    const { loggedInUser } = useSecurity();
    const [messageInput, setMessageInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const { data: messages, isLoading, isError } = useChatMessages(chatRoomId);
    const { mutate: sendMessage, isPending: isSending } = useSendMessage();

    // this is for auto-scroll to bottom when new messages arrive
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = () => {
        if (!messageInput.trim() || !loggedInUser) return;

        sendMessage({
            chatRoomId,
            content: messageInput.trim(),
            playerId: loggedInUser.id,
        }, {
            onSuccess: () => setMessageInput(''),
        });
    };

    const handleKeyPress = (e: { key: string; shiftKey: any; preventDefault: () => void; }) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    if (isLoading) {
        return (
            <Box display="flex" justifyContent="center" p={3}>
                <CircularProgress />
            </Box>
        );
    }

    if (isError) {
        return (
            <Alert severity="error">
                Failed to load chat messages
            </Alert>
        );
    }

    return (
        <Paper sx={{ height: '100%', display: 'flex', flexDirection: 'column', width: '99%' }}>
            <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>{title}</Typography>
            </Box>

            <Box
                sx={{
                    flex: 1,
                    overflowY: 'auto',
                    p: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1,
                }}
            >
                {messages && messages.length === 0 ? (
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        textAlign="center"
                        sx={{ mt: 2 }}
                    >
                        No messages yet. Start the conversation!
                    </Typography>
                ) : (
                    messages?.map((message) => (
                        <MessageBubble
                            key={message.id}
                            message={message}
                            isOwnMessage={message.senderId === loggedInUser?.id}
                        />
                    ))
                )}
                <div ref={messagesEndRef} />
            </Box>

            <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
                <Stack direction="row" spacing={1}>
                    <TextField
                        fullWidth
                        size="small"
                        placeholder="Type a message..."
                        value={messageInput}
                        onChange={(e) => setMessageInput(e.target.value)}
                        onKeyDown={handleKeyPress}
                        disabled={isSending}
                        multiline
                        maxRows={3}
                    />
                    <IconButton
                        color="primary"
                        onClick={handleSendMessage}
                        disabled={!messageInput.trim() || isSending}
                    >
                        <SendIcon />
                    </IconButton>
                </Stack>
            </Box>
        </Paper>
    );
}