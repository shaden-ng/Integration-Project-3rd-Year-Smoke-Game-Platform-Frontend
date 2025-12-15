import { Suspense } from 'react';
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
import { useQuery } from '@tanstack/react-query';
import { useSecurity } from '../hooks/useSecurity';
import { useLeaveLobby } from '../hooks/useLobby';
import * as lobbyService from '../services/lobbyService';
import { useGetGame } from '../hooks/useGames';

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
    const { mutate: leaveLobby } = useLeaveLobby();

    const { data: lobby, isLoading: lobbyLoading, error: lobbyError } = useQuery({
        queryKey: ['lobby', lobbyId],
        queryFn: () => lobbyService.getLobbyDetails(lobbyId!),
        enabled: !!lobbyId,
        refetchInterval: 3000,
    });

    const { data: match, isLoading: matchLoading } = useQuery({
        queryKey: ['match', 'lobby', lobbyId],
        queryFn: () => lobbyService.getLobbyMatch(lobbyId!),
        enabled: !!lobbyId,
        refetchInterval: 2000,
    });

    const { game, isLoading: gameLoading } = useGetGame(lobby?.gameId);

    const handleLeaveMatch = () => {
        if (lobbyId && loggedInUser?.id) {
            leaveLobby(
                { playerId: loggedInUser.id, lobbyId },
                {
                    onSuccess: () => {
                        navigate('/lobby');
                    },
                }
            );
        }
    };

    if (lobbyLoading || matchLoading || gameLoading) {
        return <MatchPageFallback />;
    }

    if (lobbyError || !lobby || !game || !match || !lobbyId) {
        return <ErrorFallback />;
    }

    const isHost = loggedInUser?.id === lobby.host;
    const gameUrl = `http://localhost:5174/?gameInstanceId=${match.gameInstanceId}`;

    return (
        <MatchView
            lobby={lobby}
            game={game}
            match={match}
            currentUserId={loggedInUser?.id || ''}
            isHost={isHost}
            gameUrl={gameUrl}
            onLeaveMatch={handleLeaveMatch}
        />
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
