import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { useParams, useNavigate } from "react-router";
import { Box, IconButton, Typography, Alert, CircularProgress, Avatar } from "@mui/material";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { ChatBox } from "../components/panels/ChatBox";
import { useSecurity } from "../hooks/useSecurity";
import { useGetOrCreatePrivateChat } from "../hooks/useChat";
import {usePlayer} from "../hooks/usePlayers.ts";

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

    const { player, isLoading: userLoading } = usePlayer(userId!);

    if (isLoading || userLoading) return <LoadingFallback />;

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

    const displayName = player?.userName || `User ${userId?.substring(0, 8)}` || 'Unknown User';
    const displayPicture = player?.profilePicture;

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

                <Avatar
                    src={displayPicture}
                    sx={{ mr: 2, width: 40, height: 40 }}
                >
                    {displayName.charAt(0).toUpperCase()}
                </Avatar>

                <Box>
                    <Typography variant="h6" fontWeight="bold" color="text.primary">
                        {displayName}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        Direct Message
                    </Typography>

                </Box>
            </Box>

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