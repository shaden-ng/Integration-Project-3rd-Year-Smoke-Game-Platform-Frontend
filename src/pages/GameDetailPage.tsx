import {ErrorBoundary} from "react-error-boundary";
import {Suspense} from "react";
import {Alert, Box, Card, CardContent, CardMedia} from "@mui/material";
import { useParams } from "react-router";
import {useGetGame} from "../hooks/useGames.ts";
import { Typography, Button } from "@mui/material";

export function GameDetailPage() {
    return (
        <ErrorBoundary fallback={<ErrorFallback />}>
            <Suspense fallback={<GameDetailPageFallback />}>
                <GameDetailPageContent />
            </Suspense>
        </ErrorBoundary>
    );
}


function GameDetailPageContent() {
    const { gameId } = useParams<{ gameId: string }>();
    const { game, isLoading } = useGetGame(gameId);

    if(isLoading) return <GameDetailPageFallback/>

    if (!game) return <p>Error</p>;

    const isFree = game.price === 0;

    return (
        <Card
            sx={{
                display: "flex",
                alignItems: "center",
                padding: 2,
                borderRadius: 2,
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                maxWidth: 700,
                gap: 2,
            }}
        >
            {/* Left side: image + text */}
            <Box sx={{ display: "flex", flex: 1, gap: 2 }}>
                <CardMedia
                    component="img"
                    image={game.banner}
                    alt={game.name}
                    sx={{ width: 140, height: 140, borderRadius: 1, objectFit: "cover" }}
                />
                <CardContent sx={{ padding: 0 }}>
                    <Typography variant="h6" fontWeight="bold">
                        {game.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {game.description}
                    </Typography>
                </CardContent>
            </Box>

            {/* Right side: add to cart button */}
            <Box>
                <Button
                    variant="contained"
                >
                    {game.price === 0 ? "Add to Library" : `Buy $${game.price}`}
                </Button>
            </Box>
        </Card>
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
                <br />
                Please try again later.
            </Alert>
        </Box>
    );
}