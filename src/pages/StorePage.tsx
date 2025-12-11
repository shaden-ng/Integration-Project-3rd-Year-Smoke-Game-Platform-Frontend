import {Suspense} from "react";
import {ErrorBoundary} from "react-error-boundary";
import {GameView} from "../components/cards/GameView.tsx";
import {Alert, Box, Skeleton, Typography} from "@mui/material";
import {useGetAllGames} from "../hooks/useGames.ts";
import {SideBar} from "../components/bars/SideBar.tsx";
import {useNavigate} from "react-router";

// import {useNavigate} from "react-router";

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
    const {games} = useGetAllGames();
    const navigate = useNavigate();

    // const navigate = useNavigate();

    // function handleOnBuy(){
    //     navigate("/lobby")
    // }
    const handleGameClick = (gameId: string) => {
        navigate(`/library/game/${gameId}`);
    };

    return (
        <Box display={"flex"} gap={4}>
            {/*<Card sx={{maxWidth: 400}} >*/}
            {/*    <CardMedia*/}
            {/*        component="img"*/}
            {/*        alt="green iguana"*/}
            {/*        height="140"*/}
            {/*        image="https://www.coolmathgames.com/sites/default/files/TicTacToe_OG-logo.jpg"*/}
            {/*    />*/}
            {/*    <div style={{display: "flex", justifyContent: "flex-start"}}>*/}
            {/*        <CardContent>*/}
            {/*            <Typography gutterBottom variant="h5">*/}
            {/*                Tic Tac Toe*/}
            {/*            </Typography>*/}
            {/*            <Typography variant="body2">*/}
            {/*                1,234 players online*/}
            {/*            </Typography>*/}
            {/*            <Typography gutterBottom variant="h5" fontWeight={"bolder"}>*/}
            {/*                Free*/}
            {/*            </Typography>*/}
            {/*        </CardContent>*/}
            {/*    </div>*/}
            {/*    <CardActions>*/}
            {/*        <Button fullWidth onClick={handleOnBuy}>Buy Now</Button>*/}
            {/*    </CardActions>*/}
            {/*</Card>*/}
            <SideBar/>
                <Box>
                <Typography variant="h4" color={"primary"} marginY={4}>
                    Popular Games
                </Typography>

                <Box
                    display="flex"
                    flexWrap="wrap"
                    gap={3}
                >


                    {games.map((game) => {
                        console.log("Game object:", game);
                        console.log("game.gameId:", game.id);

                        return (
                            <GameView
                                key={game.id}
                                game={game}
                                onClick={() => handleGameClick(game.id)}
                            />
                        );
                    })}
                </Box>
            </Box>
        </Box>
    );
}

function StoreFallback() {
    return (
        <Box display={"flex"} gap={4}>
            {/* Sidebar Skeleton */}
            <Box sx={{backgroundColor: "#004d50", paddingTop: 3, paddingX: 3, minWidth: 200}}>
                {/* First Section */}
                <Typography mb={2} variant={"h1"} fontSize={"0.90rem"}>
                    <Skeleton width={125} height={50}/>
                </Typography>
                <Box sx={{display: "flex", flexDirection: "column", gap: 2, mb: 5}}>
                    {Array.from({length: 4}).map((_, i) => (
                        <Skeleton key={i} variant="rounded" width="100%" height={50}/>
                    ))}
                </Box>

                {/* Second Section */}
                <Typography mb={2} variant={"h1"} fontSize={"0.90rem"}>
                    <Skeleton width={125} height={50}/>
                </Typography>
                <Box sx={{display: "flex", flexDirection: "column", gap: 2}}>
                    {Array.from({length: 4}).map((_, i) => (
                        <Skeleton key={i} variant="rounded" width="100%" height={50}/>
                    ))}
                </Box>
            </Box>

            <Box>
                <Typography sx={{width: 260, marginY: 4}}>
                    <Skeleton width={260} height={80}/>
                </Typography>
                <Box display="flex" flexWrap="wrap" gap={3}>
                    {Array.from({length: 5}).map((_, i) => (
                        <Box key={i} sx={{width: 250}}>
                            <Skeleton variant="rounded" width={250} height={300}/>
                        </Box>
                    ))}
                </Box>
            </Box>
        </Box>
    )
}

function ErrorFallback() {
    return (
        <Box display="flex" alignItems="center">
            <img src="/src/assets/images/errorImage.png" alt="Something Went Wrong"
                 style={{maxHeight: 800, marginLeft: 200}}/>

            <Alert severity="error" variant={"standard"}>
                <Typography variant={"body1"}
                >
                    Couldn't Get Games. (Server Might Be Down)
                </Typography>
            </Alert>
        </Box>
    )
}