import {Suspense, useContext} from "react";
import {ErrorBoundary} from "react-error-boundary";
import {Alert, Box, Skeleton, Typography} from "@mui/material";
import {SideBar} from "../components/bars/SideBar.tsx";
import {useNavigate} from "react-router";
import {useSecurity} from "../hooks/useSecurity.ts";
import {PlayerView} from "../components/cards/PlayerView.tsx";
import {usePlayerFromUser} from "../hooks/usePlayers.ts";
import {useFriendsOfPlayer} from "../hooks/useFriends.ts";
import {FriendView} from "../components/cards/FriendView.tsx";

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
    const {loggedInUser} = useSecurity();

    if (!loggedInUser) {}

    const { user } = usePlayerFromUser();
    const { friends } = useFriendsOfPlayer();
    // const navigate = useNavigate();

    // const handleGameClick = (gameId: string) => {
    //     navigate(`/store/game/${gameId}`);
    // };

    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                minHeight: "100vh",
            }}
        >
            <Box>
                <Typography variant="h4" color="primary" marginY={4}>
                    Friends
                </Typography>
            </Box>

            {/*{friends.map(friend => (*/}
            {/*    <FriendView key={friend.id} friend={friend} />*/} TODO
            {/*))}*/}

            {/*<Box*/}
            {/*    sx={{*/}
            {/*        display: "flex",*/}
            {/*        flexDirection: "column",*/}
            {/*        gap: 1,*/}
            {/*        overflowY: "auto",*/}
            {/*    }}*/}
            {/*>*/}
            {/*    /!* friends list goes here *!/*/}
            {/*    test*/}
            {/*</Box>*/}

            {/* This now sits directly under Friends */}
            <Box mt="auto">
                <PlayerView player={user} />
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