import {Suspense, useState} from "react";
import {ErrorBoundary} from "react-error-boundary";
import {Alert, Box, Divider, Popover, Skeleton, Typography, IconButton, Tooltip} from "@mui/material";
import {useNavigate} from "react-router";
import {useSecurity} from "../hooks/useSecurity.ts";
import {PlayerView} from "../components/cards/PlayerView.tsx";
import {usePlayerFromUser, usePlayersExcept} from "../hooks/usePlayers.ts";
import {useAddFriend, useFriendsOfPlayer} from "../hooks/useFriends.ts";
import {FriendView} from "../components/cards/FriendView.tsx";
import {PlayerCard} from "../components/cards/PlayerCard.tsx";
import type {User} from "../model/User.ts";
import ChatIcon from '@mui/icons-material/Chat';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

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
    if (!loggedInUser) {
        return null;
    }

    const {user} = usePlayerFromUser();
    const {friends} = useFriendsOfPlayer();
    const {allPlayers} = usePlayersExcept(user.id);
    const friendIds = new Set(friends.map(friend => friend.id));
    const navigate = useNavigate();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [selectedPlayer, setSelectedPlayer] = useState<User | null>(null);
    const open = Boolean(anchorEl);
    const {newFriendRequest} = useAddFriend();

    const handleClick = (player: User) => (event: React.MouseEvent<HTMLElement>) => {
        setSelectedPlayer(player);
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleAddFriend = () => {
        if (selectedPlayer) {
            newFriendRequest(selectedPlayer.id);
            handleClose();
        }
    };

    const handleChatWithPlayer = (playerId: string) => {
        navigate(`/chat/${playerId}`);
        handleClose();
    };

    const handleChatWithFriend = (friendId: string) => {
        navigate(`/chat/${friendId}`);
    };

    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                width: "100vw",
                maxWidth: "100vw",
                overflowX: "hidden",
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
                    <Typography variant={"h5"} fontSize={54} px={6} pt={3} mb={1}>Community</Typography>
                    <Box px={6}>
                        <Typography variant={"h6"}>Add Friends</Typography>
                    </Box>
                    <Divider/>
                    <Box pl={3} pb={3} mt={3}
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
                                    onClick={handleClick(player)}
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
                    <Typography variant="h5" color="white" pb={2} pt={1} textAlign="center">
                        Friends ({friends.length})
                    </Typography>

                    {friends.length === 0 ? (
                        <Box p={3} textAlign="center">
                            <Typography variant="body2" color="rgba(255,255,255,0.7)">
                                No friends yet. Add some friends to start chatting!
                            </Typography>
                        </Box>
                    ) : (
                        friends.map((friend) => (
                            <Box
                                key={friend.id}
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    p: 1.5,
                                    backgroundColor: "primary.dark",
                                    transition: "background-color 0.2s",
                                    "&:hover": {
                                        backgroundColor: "rgba(0, 0, 0, 0.2)",
                                    }
                                }}
                            >
                                <FriendView
                                    friend={friend}
                                    onClick={() => navigate("/lobby")}
                                />
                                <Tooltip title="Start chat">
                                    <IconButton
                                        size="small"
                                        onClick={() => handleChatWithFriend(friend.id)}
                                        sx={{
                                            color: "white",
                                            "&:hover": {
                                                backgroundColor: "rgba(255, 255, 255, 0.1)",
                                            }
                                        }}
                                    >
                                        <ChatIcon />
                                    </IconButton>
                                </Tooltip>
                            </Box>
                        ))
                    )}
                </Box>
            </Box>

            <Popover
                open={open}
                anchorEl={anchorEl}
                onClose={handleClose}
                anchorOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                }}
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'left',
                }}
            >
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                    <Box
                        p={1.5}
                        sx={{
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            transition: "all 0.3s ease-in-out",
                            backgroundColor: "#dbe8f1",
                            border: (theme) => `${theme.palette.secondary.light} solid 4px`,
                            "&:hover": {
                                backgroundColor: (theme) => `${theme.palette.info.light}`,
                                borderColor: (theme) => theme.palette.primary.main,
                            },
                        }}
                        onClick={() => selectedPlayer && handleChatWithPlayer(selectedPlayer.id)}
                    >
                        <ChatIcon color="primary" />
                        <Typography color={"primary"} fontWeight={"bold"} fontSize={"1rem"}>
                            Start Chat
                        </Typography>
                    </Box>

                    <Box
                        p={1.5}
                        sx={{
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            transition: "all 0.3s ease-in-out",  // smooth animation
                            backgroundColor: "#dbe8f1",
                            border: (theme) => `${theme.palette.secondary.light} solid 4px`,
                            "&:hover": {
                                backgroundColor: (theme) => `${theme.palette.success.main}`,
                                borderColor: (theme) => theme.palette.primary.main,
                            },
                        }}
                        onClick={handleAddFriend}
                    >
                        <PersonAddIcon color="primary" />
                        <Typography color={"primary"} fontWeight={"bold"} fontSize={"1rem"}>
                            Add Friend
                        </Typography>
                    </Box>
                </Box>
            </Popover>

            <Box mt="auto">
                <PlayerView player={user}/>
            </Box>
        </Box>
    );
}

function CommunityPageFallback() {
    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                width: "100vw",
                minHeight: "100vh",
                overflowX: "hidden",
            }}
        >
            <Box sx={{display: "flex", justifyContent: "space-between"}}>
                <Box
                    marginX={8}
                    marginTop={5}
                    width="100%"
                    sx={{
                        border: "3px solid rgba(0,0,0,0.1)",
                        paddingBottom: 4,
                    }}
                >
                    <Box px={6} pt={6}>
                        <Skeleton variant="text" width={400} height={100}/>
                        <Skeleton variant="text" width={110} height={50}/>
                    </Box>

                    <Divider sx={{my: 2}}/>

                    <Box
                        pt={3} pl={3} pb={3}
                        sx={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: 3,
                        }}
                    >
                        {Array.from({length: 6}).map((_, i) => (
                            <Skeleton
                                key={i}
                                variant="rounded"
                                width={250}
                                height={80}
                            />
                        ))}
                    </Box>
                </Box>

                <Box
                    width="20rem"
                    sx={{
                        backgroundColor: "primary.main",
                        borderStartStartRadius: 20,
                        border: "5px solid rgba(255,255,255,0.2)",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
                        paddingX: 2,
                        paddingBottom: 2,
                    }}
                >
                    <Box py={2}>
                        <Skeleton
                            variant="text"
                            width={120}
                            height={50}
                            sx={{mx: "auto"}}
                        />
                    </Box>

                    {Array.from({length: 5}).map((_, i) => (
                        <Skeleton
                            key={i}
                            variant="rounded"
                            height={50}
                            sx={{mb: 1}}
                        />
                    ))}
                </Box>
            </Box>

            <Box mt="auto" px={4} pb={2}>
                <Skeleton variant="rounded" height={80}/>
            </Box>
        </Box>
    );
}

function ErrorFallback() {
    return (
        <Box display="flex" alignItems="center">
            <img src="/src/assets/images/errorImage.png" alt="Something Went Wrong"
                 style={{maxHeight: 800, marginLeft: 200}}/>

            <Alert severity="error" variant={"standard"}>
                <Typography variant={"body1"}>
                    Couldn't Get Users. (Server Might Be Down)
                </Typography>
            </Alert>
        </Box>
    )
}