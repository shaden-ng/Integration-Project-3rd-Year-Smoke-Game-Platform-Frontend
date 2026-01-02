import {useNavigate, useParams} from "react-router";
import {useGetGame} from "../../hooks/useGames.ts";
import {usePlayerLibrary} from "../../hooks/useLibrary.ts";
import {useMemo} from "react";
import {Box, Button, Tab, Tabs, Typography} from "@mui/material";
import {GameDetailPageFallback} from "./GameDetailPageFallback.tsx";
import './gamedetailpage.scss'
import { styles } from './gameDetailPageStyles';
import { useSecurity } from "../../hooks/useSecurity.ts";
import {useAddGame, useGetBasket} from "../../hooks/useBasket.ts";

export function GameDetailPageContent() {
    const navigate = useNavigate();
    const {gameId} = useParams<{ gameId: string }>();
    const {game, isLoading: isGameLoading} = useGetGame(gameId);
    const {data: libraryItems = [], isLoading: isLibraryLoading} = usePlayerLibrary();
    const { loggedInUser } = useSecurity();
    const playerId = loggedInUser?.id;
    const { addGame, isAdding } = useAddGame(playerId);

    const isInLibrary = useMemo(
        () => libraryItems.some(item => item.gameId === gameId),
        [libraryItems, gameId]
    );
    const { basket } = useGetBasket(playerId);


    const handleButtonClick = () => {
        if (isInLibrary) {
            navigate('/library');
        } else {
            if (gameId && playerId) {
                addGame(gameId);
            }
        }
    };
    const isInBasket = useMemo(() => {
        if (!basket) return false;
        return basket.games.some(item => item.id === gameId);
    }, [basket, gameId]);


    if (isGameLoading || isLibraryLoading) return <GameDetailPageFallback/>;
    if (!game) return <p>Error loading game</p>;

    // const isFree = game.price === 0;

    return (
        <Box sx={styles.container}>
            <Box sx={styles.mainFlex}>
                <Box sx={{ flex: 1 }}>
                    <Box sx={styles.bannerBox}>
                        <img src={game.bannerImage} alt={game.name} className="image-contain" />
                    </Box>

                    <Typography variant="h4" fontWeight="bold" gutterBottom>
                        {game.name}
                    </Typography>

                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {game.description}
                    </Typography>

                    <Tabs value={0} sx={styles.tabs}>
                        <Tab label="About" />
                        <Tab label="Achievements" />
                        <Tab label="Statistics" />
                        <Tab label="Reviews" />
                    </Tabs>

                    <Box sx={styles.aboutBox}>
                        <Typography variant="h6" fontWeight="bold" gutterBottom>
                            About This Game
                        </Typography>
                        <Typography variant="body2">{game.description}</Typography>
                    </Box>

                    <Box sx={styles.featureBox}>
                        <Typography variant="h6" fontWeight="bold" gutterBottom>
                            Features
                        </Typography>
                        {game.features?.length > 0 ? (
                            game.features.map((feature, index) => (
                                <Typography key={index} variant="body2">✓ {feature}</Typography>
                            ))
                        ) : (
                            <Typography variant="body2" color="text.secondary">No features listed.</Typography>
                        )}
                    </Box>

                    <Box sx={styles.requirementsBox}>
                        <Typography variant="h6" fontWeight="bold" gutterBottom>
                            System Requirements
                        </Typography>
                        {game.requirements?.length > 0 ? (
                            game.requirements.map((req, index) => (
                                <Typography key={index} variant="body2" color="text.secondary">• {req}</Typography>
                            ))
                        ) : (
                            <Typography variant="body2" color="text.secondary">No system requirements specified.</Typography>
                        )}
                    </Box>
                </Box>

                <Box sx={styles.sidebar}>
                    <Box sx={styles.sidebarImageBox}>
                        <img
                            src={game.displayImage}
                            alt={game.name}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </Box>

                    <Typography variant="h5" fontWeight="bold" textAlign="center" sx={{ mb: 2 }}>
                        €{game.price.toFixed(2)}
                    </Typography>

                    <Button
                        variant="contained"
                        fullWidth
                        size="large"
                        onClick={handleButtonClick}
                        disabled={isAdding || isInBasket}
                        sx={styles.priceButton(isInLibrary)}
                    >
                        {isInLibrary ? 'IN LIBRARY' : isInBasket ? 'IN BASKET' : isAdding ? 'ADDING...' : 'ADD TO BASKET'}
                    </Button>

                    <Box sx={styles.infoBox}>
                        <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                            Game Info:
                        </Typography>
                        <Typography variant="body2" color="text.secondary">Developer</Typography>
                        <Typography variant="body2" fontWeight="bold" gutterBottom>{game.developer}</Typography>
                        <Typography variant="body2" color="text.secondary">Release Date</Typography>
                        <Typography variant="body2" fontWeight="bold" gutterBottom>
                            {new Date(game.releaseDate).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">Players</Typography>
                        <Typography variant="body2" fontWeight="bold" gutterBottom>
                            {game.minPlayers} – {game.maxPlayers} players
                        </Typography>
                    </Box>

                    <Box sx={styles.achievementsBox}>
                        <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                            Achievements
                        </Typography>
                        <Typography variant="h3" fontWeight="bold">23</Typography>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                            Total Achievements
                        </Typography>
                        <Button variant="text" color="secondary" fullWidth>
                            VIEW ALL
                        </Button>
                    </Box>
                </Box>
            </Box>
        </Box>
    );

}
