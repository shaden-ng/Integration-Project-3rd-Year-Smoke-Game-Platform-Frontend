import {Suspense} from "react";
import {ErrorBoundary} from "react-error-boundary";
import {Alert, Box, Divider, Skeleton, Typography} from "@mui/material";
import {useNavigate} from "react-router";
import {useSecurity} from "../hooks/useSecurity.ts";
import {PlayerView} from "../components/cards/PlayerView.tsx";
import {usePlayerFromUser, usePlayersExcept} from "../hooks/usePlayers.ts";
import {useFriendsOfPlayer} from "../hooks/useFriends.ts";
import {FriendView} from "../components/cards/FriendView.tsx";
import {PlayerCard} from "../components/cards/PlayerCard.tsx";

export function CommunityPage() {
    return (
        <ErrorBoundary fallback={<ErrorFallback/>}>
            <Suspense fallback={<CommunityPageFallback/>}>
                <CommunityPageContent/>
            </Suspense>
        </ErrorBoundary>
    )
}

function CommunityPageContent() {
    const { loggedInUser } = useSecurity();
    if (!loggedInUser) {}

    const {user} = usePlayerFromUser();
    const {friends} = useFriendsOfPlayer();
    const { allPlayers } = usePlayersExcept(user.id);
    const friendIds = new Set(friends.map(friend => friend.id));

    const navigate = useNavigate();

    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                width: "100vw",        // force full viewport width
                maxWidth: "100vw",     // prevent overflow
                overflowX: "hidden",   // hide horizontal scroll
                minHeight: "100vh",
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                }}
            >
                <Box marginX={8} marginTop={5} width={"100%"} sx={{
                    border: (theme) => `${theme.palette.secondary.light} solid 3px`,
                }}>
                    <Typography variant={"h2"} px={6} pt={6}>Community</Typography>
                    <Box px={6}>
                        <Typography variant={"h6"}>Add Friends</Typography>
                    </Box>
                    <Divider/>
                    <Box mt={3}
                         sx={{
                             display: "flex",
                             flexWrap: "wrap",
                             gap: 3,
                             width: "100%",
                         }}>

                        {allPlayers
                            .filter(player => !friendIds.has(player.id))
                            .map(player => (
                                <PlayerCard
                                    key={player.id}
                                    player={player}
                                    onClick={() =>console.log("user pressed")}
                                />
                            ))}
                    </Box>
                </Box>
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        backgroundColor: "primary.main",
                        borderStartStartRadius: 20,
                        border: (theme) => `5px solid ${theme.palette.secondary.light}`,
                        boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
                    }}
                    width="20rem"
                >
                    <Typography variant="h5" color="white" pb={2} pt={1} textAlign="center">Friends</Typography>

                    {friends.map((friend) => (
                        <FriendView
                            key={friend.id}
                            friend={friend}
                            onClick={() => navigate("/lobby")}
                        />
                    ))}
                </Box>
            </Box>

            <Box mt="auto">
                <PlayerView player={user}/>
            </Box>
        </Box>
    );
}

function CommunityPageFallback() {
    return (
        <Box display={"flex"} gap={4}>
            <Box sx={{backgroundColor: "#004d50", paddingTop: 3, paddingX: 3, minWidth: 200}}>
                <Typography mb={2} variant={"h1"} fontSize={"0.90rem"}>
                    <Skeleton width={125} height={50}/>
                </Typography>
                <Box sx={{display: "flex", flexDirection: "column", gap: 2, mb: 5}}>
                    {Array.from({length: 4}).map((_, i) => (
                        <Skeleton key={i} variant="rounded" width="100%" height={50}/>
                    ))}
                </Box>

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