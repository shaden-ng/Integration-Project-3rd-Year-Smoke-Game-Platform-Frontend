import {ErrorBoundary} from "react-error-boundary";
import {Suspense} from "react";
import {Alert, Box} from "@mui/material";
import {useParams} from "react-router";
import {useGetGame} from "../hooks/useGames.ts";
import {Typography, Button} from "@mui/material";
import './gamedetailpage.scss'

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
    const {gameId} = useParams<{ gameId: string }>();
    const {game, isLoading} = useGetGame(gameId);
    if (isLoading) return <GameDetailPageFallback/>
    if (!game) return <p>Error</p>;
    const isFree = game.price === 0;

    return (
        <div className="gamedetail-box">
            <Box
                sx={{
                    width: 400,
                    height: 300,
                    borderRadius: 3,
                    overflow: "hidden",
                    flexShrink: 0,
                    boxShadow: "0 6px 18px rgba(0,0,0,0.4)",
                }}
            >
                <img
                    src={game.displayImage}
                    alt={game.name}
                    style={{
                        width: "100%", height: "100%", objectFit: "contain",
                        backgroundColor: "#000"
                    }}
                />
            </Box>

            <Box
                sx={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                }}
            >
                <Box>
                    <Typography variant="h3" fontWeight="bold" gutterBottom>
                        {game.name}
                    </Typography>

                    <Typography variant="body1" color="text.secondary" sx={{mb: 4}}>
                        {game.description}
                    </Typography>

                    <Typography variant="h6">
                        Price: {isFree ? "Free" : `$${game.price}`}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Players: {game.minPlayers} – {game.maxPlayers}
                    </Typography>
                </Box>
                <Box sx={{mt: 4}}>

                    {isFree ?
                        <Button variant="contained" size="large" sx={{mr: 2}}>
                           Add to Library
                        </Button> :
                        <Button variant="contained" size="large" sx={{mr: 2}}>
                            Buy €{game.price}
                        </Button>}
                </Box>
            </Box>

        </div>
    );
}

function GameDetailPageFallback() {
    //TODO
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