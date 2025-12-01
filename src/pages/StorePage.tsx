import {Suspense} from "react";
import {ErrorBoundary} from "react-error-boundary";
import {GameView} from "../components/GameView.tsx";

// import {useNavigate} from "react-router";
import {Alert, Box, Skeleton, Card, CardMedia, CardContent, CardActions, Typography, Button} from "@mui/material";
import {useGetAllGames} from "../hooks/useGames.ts";

export function StorePage() {
    return (
        <ErrorBoundary fallback={<ErrorFallback/>}>
            <Suspense fallback={<StoreFallback/>}>
                <StorePageContent/>
            </Suspense>
        </ErrorBoundary>
    )
}

function StorePageContent() {
    // const navigate = useNavigate();
    const {games} = useGetAllGames();

    return (
        <div>
            <Card sx={{maxWidth: 400}}>
                <CardMedia
                    component="img"
                    alt="green iguana"
                    height="140"
                    image="https://www.coolmathgames.com/sites/default/files/TicTacToe_OG-logo.jpg"
                />
                <div style={{display: "flex", justifyContent: "flex-start"}}>
                    <CardContent>
                        <Typography gutterBottom variant="h5">
                            Tic Tac Toe
                        </Typography>
                        <Typography variant="body2">
                            1,234 players online
                        </Typography>
                        <Typography gutterBottom variant="h5" fontWeight={"bolder"}>
                            Free
                        </Typography>
                    </CardContent>
                </div>
                <CardActions>
                    <Button fullWidth>Buy Now</Button>
                </CardActions>
            </Card>
            {games.map((game) => (
                <GameView game={game}>
                </GameView>
            ))}
        </div>
    );
}

function StoreFallback() {
    return (
        <Box display="flex" flexDirection="column" gap={2} justifyContent="center" flexWrap="wrap"
             sx={{minHeight: 250}}>
            {Array.from({length: 3}).map((_, i) => (
                <Box key={i} sx={{width: 260}}>
                    <Skeleton variant="rounded" width={260} height={80}/>
                </Box>
            ))}
        </Box>
    )
}

function ErrorFallback() {
    return (
        <div>
            <Box display="flex" justifyContent="center">
                <Alert severity="error">
                    <strong>Server Error. Couldn't Get Games. Try again later. (Server Might Be Down)</strong><br/>
                </Alert>
            </Box>
        </div>
    )
}