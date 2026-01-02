import {Suspense, useEffect, useState} from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { useNavigate, useParams } from 'react-router';
import {
    Alert,
    Box,
    Button,
    Skeleton,
    Typography,
} from '@mui/material';
import { MatchView } from '../components/views/MatchView';
import { useSecurity } from '../hooks/useSecurity';
import {useLobbyDetails, useLobbyMatch, useAbandonMatch} from '../hooks/useLobby';
import { useGetGame } from '../hooks/useGames';
import {ConfirmationDialog} from "../components/dialogs/ConfirmationDialog.tsx";
import { useMatchChatRoom } from '../hooks/useChat';

export function MatchPage() {
    return (
        <ErrorBoundary fallback={<ErrorFallback />}>
            <Suspense fallback={<MatchPageFallback />}>
                <MatchPageContent />
            </Suspense>
        </ErrorBoundary>
    );
}

function MatchPageContent() {
    const { lobbyId } = useParams<{ lobbyId: string }>();
    const navigate = useNavigate();
    const { loggedInUser } = useSecurity();
    const { mutate: abandonMatch } = useAbandonMatch();
    const { data: match, isLoading: matchLoading, isError: isMatchError } = useLobbyMatch(lobbyId!);
    const [isLeavingMatch, setIsLeavingMatch] = useState(false);
    const { lobby, isLoading: isLobbyLoading, isError: isLobbyError } = useLobbyDetails(lobbyId!, !isLeavingMatch);
    const { data: chatRoom } = useMatchChatRoom(lobbyId);

    const { game, isLoading: gameLoading } = useGetGame(lobby?.gameId);

    const [showAbandonConfirmation, setShowAbandonConfirmation] = useState(false);

    const handleLeaveMatch = () => {
        setShowAbandonConfirmation(true);
    };

    const executeLeaveMatch = () => {
        if (!lobbyId || !loggedInUser?.id) return;
        setIsLeavingMatch(true);

        abandonMatch(
            { playerId: loggedInUser.id, lobbyId },
            {
                onSuccess: () => {
                    navigate('/lobby');
                },
                onError: (error) => {
                    console.error('failed to leave match:', error);
                    setIsLeavingMatch(false);
                }
            }
        );
        setShowAbandonConfirmation(false);
    };

    useEffect(() => {
        if (match?.status === 'FINISHED') {
            const timer = setTimeout(() => {
                navigate('/lobby', {

                });
            }, 3000);

            return () => clearTimeout(timer);
        }
    }, [match?.status, navigate]);

    if (isLobbyLoading || matchLoading || gameLoading) {
        return <MatchPageFallback />;
    }

    if (isLobbyError || isMatchError || !lobby || !game || !match || !chatRoom) {
        return <ErrorFallback />;
    }

    const isHost = loggedInUser?.id === lobby.host;
    // const gameUrl = `http://localhost:5174/play/${match.gameInstanceId}`;
    const gameUrl = `${game.gameServiceUrl}/play/${match.gameInstanceId}`;
    console.log(gameUrl);

    return (
        <>
            <MatchView
                lobby={lobby}
                game={game}
                match={match}
                chatRoom={chatRoom}
                currentUserId={loggedInUser?.id || ''}
                isHost={isHost}
                gameUrl={gameUrl}
                onLeaveMatch={handleLeaveMatch}
            />

            <ConfirmationDialog
                open={showAbandonConfirmation}
                title="Leave Active Match?"
                message="You are about to leave an active game!"
                warningMessage="This will cancel the match for all players. This action cannot be undone."
                confirmText="Leave Match"
                confirmColor="error"
                onConfirm={executeLeaveMatch}
                onCancel={() => setShowAbandonConfirmation(false)}
            />
        </>
    );
}

function ErrorFallback() {
    const navigate = useNavigate();

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '60vh',
                gap: 2,
            }}
        >
            <Alert severity="error" sx={{ maxWidth: 500 }}>
                <Typography variant="body1">
                    Failed to load match. The lobby may not exist or the game is no longer available.
                </Typography>
            </Alert>
            <Button variant="contained" onClick={() => navigate('/lobby')}>
                Back to Lobbies
            </Button>
        </Box>
    );
}

function MatchPageFallback() {
    return (
        <Box sx={{ display: 'flex', height: 'calc(100vh - 64px)' }}>
            <Box sx={{ flex: 1, p: 2 }}>
                <Skeleton variant="text" width={200} height={40} sx={{ mb: 2 }} />
                <Skeleton variant="rounded" height="100%" />
            </Box>
            <Box sx={{ width: 320, p: 2 }}>
                <Skeleton variant="text" width={150} height={32} sx={{ mb: 2 }} />
                <Skeleton variant="rounded" height={400} />
            </Box>
        </Box>
    );
}