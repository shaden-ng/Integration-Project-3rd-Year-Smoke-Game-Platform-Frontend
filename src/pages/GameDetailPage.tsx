import {ErrorBoundary} from "react-error-boundary";
import {Suspense, useMemo} from "react";
import {Alert, Box} from "@mui/material";
import {useParams} from "react-router";
import {useGetGame} from "../hooks/useGames.ts";
import {Typography, Button, Tabs, Tab} from "@mui/material";
import './gamedetailpage.scss'
import {useAddGameToLibrary, usePlayerLibrary} from "../hooks/useLibrary.ts";

export function GameDetailPage() {
    return (
        <ErrorBoundary fallback={<ErrorFallback/>}>
            <Suspense fallback={<GameDetailPageFallback/>}>
                <GameDetailPageContent/>
            </Suspense>
        </ErrorBoundary>
    );
}


function GameDetailPageContent() {
    const { gameId } = useParams<{ gameId: string }>();

    const { game, isLoading: isGameLoading } = useGetGame(gameId);
    const { data: libraryItems = [], isLoading: isLibraryLoading } = usePlayerLibrary();

    const addGameMutation = useAddGameToLibrary();

    const isInLibrary = useMemo(
        () => libraryItems.some(item => item.gameId === gameId),
        [libraryItems, gameId]
    );

    const handleAddToLibrary = () => {
        if (!game) return;
        addGameMutation.mutate(game.id);
    };

    if (isGameLoading || isLibraryLoading) return <GameDetailPageFallback />;
    if (!game) return <p>Error loading game</p>;

    const isFree = game.price === 0;

    return (
        <Box sx={{maxWidth: 1200, mx: 'auto', p: 2}}>
            <Box sx={{display: 'flex', gap: 2}}>
                <Box sx={{flex: 1}}>
                    <Box
                        sx={{
                            width: '100%',
                            height: 400,
                            backgroundColor: '#ccc',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: '1px solid #999',
                            mb: 2
                        }}
                    >
                        <img
                            src={game.displayImage}
                            alt={game.name}
                            style={{
                                maxWidth: "100%",
                                maxHeight: "100%",
                                objectFit: "contain"
                            }}
                        />
                    </Box>

                    <Typography variant="h4" fontWeight="bold" gutterBottom>
                        {game.name}
                    </Typography>

                    <Typography variant="body2" color="text.secondary" sx={{mb: 2}}>
                        {game.description}
                    </Typography>

                    <Tabs value={0} sx={{borderBottom: 1, borderColor: 'divider', mb: 2}}>
                        <Tab label="About"/>
                        <Tab label="Achievements"/>
                        <Tab label="Statistics"/>
                        <Tab label="Reviews"/>
                    </Tabs>

                    <Box sx={{border: '1px solid #ddd', p: 2, mb: 2}}>
                        <Typography variant="h6" fontWeight="bold" gutterBottom>
                            About This Game
                        </Typography>
                        <Typography variant="body2">
                            {game.description}
                        </Typography>
                    </Box>

                    <Box sx={{border: '1px solid #ddd', p: 2, mb: 2}}>
                        <Typography variant="h6" fontWeight="bold" gutterBottom>
                            Features
                        </Typography>
                        {/* TODO map actual game features */}
                        <Typography variant="body2">✓ Play against AI with multiple difficulty levels</Typography>
                        <Typography variant="body2">✓ Online multiplayer matchmaking</Typography>
                        <Typography variant="body2">✓ 20+ achievements to unlock</Typography>
                        <Typography variant="body2">✓ Track your win/loss statistics</Typography>
                    </Box>

                    <Box sx={{border: '1px solid #ddd', p: 2}}>
                        <Typography variant="h6" fontWeight="bold" gutterBottom>
                            System Requirements
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Modern web browser with JavaScript enabled
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Stable internet connection for online play
                        </Typography>
                    </Box>
                </Box>

                <Box sx={{width: 280, flexShrink: 0}}>
                    <Box
                        sx={{
                            width: '100%',
                            height: 150,
                            backgroundColor: '#ccc',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: '1px solid #999',
                            mb: 2
                        }}
                    >
                        <img
                            src={game.displayImage}
                            alt={game.name}
                            style={{
                                maxWidth: "100%",
                                maxHeight: "100%",
                                objectFit: "contain"
                            }}
                        />
                    </Box>

                    <Typography variant="h5" fontWeight="bold" textAlign="center" sx={{mb: 2}}>
                        €{game.price.toFixed(2)}
                    </Typography>

                    <Button
                        variant="contained"
                        fullWidth
                        size="large"
                        disabled={isInLibrary}
                        sx={{
                            mb: 1,
                            backgroundColor: isInLibrary ? '#4caf50' : '#000',
                            '&:hover': {backgroundColor: isInLibrary ? '#4caf50' : '#333'},
                            '&.Mui-disabled': {
                                backgroundColor: '#4caf50',
                                color: 'white',
                                opacity: 1
                            }
                        }}
                    >
                        {isInLibrary ? 'ADDED TO LIBRARY' : 'ADD TO BASKET'}
                    </Button>


                    <Box sx={{border: '1px solid #ddd', p: 2, mb: 2, backgroundColor: '#b2b4c3'}}>
                        <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                            Game Info:
                        </Typography>
                        <Typography variant="body2" color="text.secondary">Developer</Typography>
                        <Typography variant="body2" fontWeight="bold" gutterBottom> Developers hier </Typography>

                        <Typography variant="body2" color="text.secondary">Release Date</Typography>
                        <Typography variant="body2" fontWeight="bold" gutterBottom> Release date here</Typography>

                        <Typography variant="body2" color="text.secondary">Players</Typography>
                        <Typography variant="body2" fontWeight="bold" gutterBottom>
                            {game.minPlayers} – {game.maxPlayers} players
                        </Typography>
                    </Box>

                    <Box sx={{border: '1px solid #ddd', p: 2, textAlign: 'center'}}>
                        <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                            Achievements
                        </Typography>
                        <Typography variant="h3" fontWeight="bold">23</Typography>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                            Total Achievements
                        </Typography>
                        <Button variant="outlined" fullWidth>
                            VIEW ALL
                        </Button>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
function GameDetailPageFallback() {
    return "";
}

function ErrorFallback() {
    return (
        <Box display="flex" justifyContent="center" p={4}>
            <Alert severity="error">
                <strong>Failed to load game detail page</strong>
                <br/>
                Please try again later.
            </Alert>
        </Box>
    );
}