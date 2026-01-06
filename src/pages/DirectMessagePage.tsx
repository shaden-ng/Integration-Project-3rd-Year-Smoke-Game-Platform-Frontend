import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { useParams, useNavigate } from "react-router";
import { Box, IconButton, Typography, Alert, CircularProgress, Avatar } from "@mui/material";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { ChatBox } from "../components/panels/ChatBox";
import { useSecurity } from "../hooks/useSecurity";
import { useGetOrCreatePrivateChat } from "../hooks/useChat";

export function DirectMessagePage() {
    return (
        <ErrorBoundary fallback={<ErrorFallback />}>
            <Suspense fallback={<LoadingFallback />}>
                <DirectMessageContent />
            </Suspense>
        </ErrorBoundary>
    );
}

function DirectMessageContent() {
    const { userId } = useParams<{ userId: string }>();
    const navigate = useNavigate();
    const { loggedInUser } = useSecurity();

    const { data: chatRoom, isLoading, isError } = useGetOrCreatePrivateChat(
        loggedInUser?.id,
        userId
    );

    if (isLoading) return <LoadingFallback />;

    if (isError || !chatRoom) {
        return (
            <Box
                display="flex"
                flexDirection="column"
                alignItems="center"
                justifyContent="center"
                minHeight="100vh"
                gap={2}
            >
                <Alert severity="error">Failed to load chat room</Alert>
                <IconButton onClick={() => navigate(-1)} color="primary">
                    <ArrowBackIcon /> Go Back
                </IconButton>
            </Box>
        );
    }

    const otherUserId = chatRoom.participantIds.find((id: string | undefined) => id !== loggedInUser?.id);
    const otherUserName = otherUserId ? `User ${otherUserId.substring(0, 8)}` : 'Unknown User';

    return (
        <Box
            sx={{
                height: "100vh",
                display: "flex",
                flexDirection: "column",
                bgcolor: "background.default",
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    p: 2,
                    borderBottom: 1,
                    borderColor: "divider",
                    bgcolor: "background.paper",
                    boxShadow: 1,
                }}
            >
                <IconButton
                    onClick={() => navigate(-1)}
                    sx={{ mr: 2 }}
                    aria-label="go back"
                >
                    <ArrowBackIcon />
                </IconButton>

                <Avatar sx={{ mr: 2, width: 40, height: 40 }}>
                    {otherUserName.charAt(0).toUpperCase()}
                </Avatar>
                <Box>
                    <Typography variant="h6" fontWeight="bold">
                        {otherUserName}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        Direct Message
                    </Typography>
                </Box>
            </Box>

            {/* Chat Box */}
            <Box sx={{ flex: 1, overflow: "hidden" }}>
                <ChatBox
                    chatRoomId={chatRoom.id}
                    title=""
                />
            </Box>
        </Box>
    );
}

function LoadingFallback() {
    return (
        <Box
            display="flex"
            flexDirection="column"
            justifyContent="center"
            alignItems="center"
            minHeight="100vh"
            gap={2}
        >
            <CircularProgress size={60} />
            <Typography variant="h6" color="text.secondary">
                Loading chat...
            </Typography>
        </Box>
    );
}

function ErrorFallback() {
    const navigate = useNavigate();

    return (
        <Box
            display="flex"
            flexDirection="column"
            justifyContent="center"
            alignItems="center"
            minHeight="100vh"
            gap={3}
        >
            <Alert severity="error" sx={{ maxWidth: 400 }}>
                <Typography variant="body1">
                    Something went wrong loading the chat
                </Typography>
            </Alert>
            <IconButton
                onClick={() => navigate(-1)}
                color="primary"
                sx={{
                    border: 2,
                    borderColor: 'primary.main',
                    '&:hover': { bgcolor: 'primary.light' }
                }}
            >
                <ArrowBackIcon sx={{ mr: 1 }} /> Go Back
            </IconButton>
        </Box>
    );
}