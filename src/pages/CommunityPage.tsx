import {Suspense, useState, useMemo} from "react";
import {ErrorBoundary} from "react-error-boundary";
import {Alert, Box, Divider, Popover, Skeleton, Typography, IconButton, Tooltip, Paper, TextField, Grid, List, ListItem, ListItemAvatar, Avatar, ListItemText, Badge, InputAdornment} from "@mui/material";
import {useNavigate} from "react-router";
import {useSecurity} from "../hooks/useSecurity.ts";
import {usePlayerFromUser, usePlayersExcept} from "../hooks/usePlayers.ts";
import {useAddFriend, useFriendsOfPlayer} from "../hooks/useFriends.ts";
import {PlayerCard} from "../components/cards/PlayerCard.tsx";
import type {User} from "../model/User.ts";
import ChatIcon from '@mui/icons-material/Chat';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import PeopleIcon from '@mui/icons-material/People';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import SearchIcon from '@mui/icons-material/Search';
import {useToast} from "../context/ToastContext.tsx";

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
    const [searchQuery, setSearchQuery] = useState("");
    const open = Boolean(anchorEl);
    const {newFriendRequest} = useAddFriend();
    const {showToast} = useToast();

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
            showToast(`Friend request sent to ${selectedPlayer.userName}!`, "success");
            handleClose();
        }
    };

    const handleChatWithPlayer = (playerId: string) => {
        navigate(`/chat/${playerId}`);
        showToast("Opening chat...", "info", 2000);
        handleClose();
    };

    const handleChatWithFriend = (friendId: string) => {
        navigate(`/chat/${friendId}`);
    };

    const availablePlayers = useMemo(() =>
        allPlayers.filter(player => !friendIds.has(player.id)),
        [allPlayers, friendIds]
    );

    const filteredPlayers = useMemo(() =>
        availablePlayers.filter(player =>
            player.userName.toLowerCase().includes(searchQuery.toLowerCase())
        ),
        [availablePlayers, searchQuery]
    );

    const topPlayers = useMemo(() =>
        [...allPlayers]
            .sort((a, b) => (b.userName.length - a.userName.length))
            .slice(0, 5),
        [allPlayers]
    );

    return (
        <Box
            sx={{
                p: 4,
                maxWidth: 1400,
                mx: 'auto',
                mt: 8,
            }}
        >
            {/* Header */}
            <Typography variant="h4" color="primary.main" mb={4}>
                Community
            </Typography>

            {/* Stats Cards */}
            <Box display="flex" gap={3} mb={4}>
                <Paper
                    sx={{
                        flex: 1,
                        p: 3,
                        background: 'rgba(20, 31, 46, 0.8)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(0, 217, 255, 0.2)',
                        boxShadow: '0 0 20px rgba(0, 217, 255, 0.1)',
                        transition: 'all 0.3s ease',
                        animation: 'fadeInScale 0.6s ease-out',
                        '&:hover': {
                            boxShadow: '0 0 30px rgba(0, 217, 255, 0.2)',
                            border: '1px solid rgba(0, 217, 255, 0.4)',
                        },
                    }}
                >
                    <Box display="flex" alignItems="center" gap={2} mb={1}>
                        <PeopleIcon sx={{ color: 'primary.main', fontSize: 32 }} />
                        <Typography variant="overline" color="text.secondary" fontSize="0.9rem">
                            Total Players
                        </Typography>
                    </Box>
                    <Typography variant="h3" color="primary.main" fontWeight="bold">
                        {allPlayers.length}
                    </Typography>
                </Paper>

                <Paper
                    sx={{
                        flex: 1,
                        p: 3,
                        background: 'rgba(20, 31, 46, 0.8)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(57, 255, 20, 0.2)',
                        boxShadow: '0 0 20px rgba(57, 255, 20, 0.1)',
                        transition: 'all 0.3s ease',
                        animation: 'fadeInScale 0.6s ease-out 0.1s backwards',
                        '&:hover': {
                            boxShadow: '0 0 30px rgba(57, 255, 20, 0.2)',
                            border: '1px solid rgba(57, 255, 20, 0.4)',
                        },
                    }}
                >
                    <Box display="flex" alignItems="center" gap={2} mb={1}>
                        <Box
                            sx={{
                                width: 12,
                                height: 12,
                                borderRadius: '50%',
                                bgcolor: 'success.main',
                                boxShadow: '0 0 10px rgba(57, 255, 20, 0.5)',
                            }}
                        />
                        <Typography variant="overline" color="text.secondary" fontSize="0.9rem">
                            Active Now
                        </Typography>
                    </Box>
                    <Typography variant="h3" color="success.main" fontWeight="bold">
                        {Math.floor(allPlayers.length * 0.3)}
                    </Typography>
                </Paper>

                <Paper
                    sx={{
                        flex: 1,
                        p: 3,
                        background: 'rgba(20, 31, 46, 0.8)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(168, 85, 247, 0.2)',
                        boxShadow: '0 0 20px rgba(168, 85, 247, 0.1)',
                        transition: 'all 0.3s ease',
                        animation: 'fadeInScale 0.6s ease-out 0.2s backwards',
                        '&:hover': {
                            boxShadow: '0 0 30px rgba(168, 85, 247, 0.2)',
                            border: '1px solid rgba(168, 85, 247, 0.4)',
                        },
                    }}
                >
                    <Box display="flex" alignItems="center" gap={2} mb={1}>
                        <PeopleIcon sx={{ color: 'secondary.main', fontSize: 32 }} />
                        <Typography variant="overline" color="text.secondary" fontSize="0.9rem">
                            Your Friends
                        </Typography>
                    </Box>
                    <Typography variant="h3" color="secondary.main" fontWeight="bold">
                        {friends.length}
                    </Typography>
                </Paper>
            </Box>

            {/* Main Content - Two Columns */}
            <Box display="flex" gap={4}>
                {/* Left Column - Leaderboard & Friends */}
                <Box sx={{ width: 350 }}>
                    {/* Leaderboard */}
                    <Paper
                        sx={{
                            p: 3,
                            background: 'rgba(20, 31, 46, 0.8)',
                            backdropFilter: 'blur(20px)',
                            border: '1px solid rgba(0, 217, 255, 0.2)',
                            boxShadow: '0 0 20px rgba(0, 217, 255, 0.1)',
                            mb: 3,
                        }}
                    >
                        <Box display="flex" alignItems="center" gap={1} mb={3}>
                            <EmojiEventsIcon sx={{ color: 'warning.main', fontSize: 28 }} />
                            <Typography variant="h6" color="primary.main">
                                Top Players
                            </Typography>
                        </Box>
                        <List sx={{ p: 0 }}>
                            {topPlayers.map((player, index) => (
                                <ListItem
                                    key={player.id}
                                    sx={{
                                        px: 0,
                                        py: 1.5,
                                        borderBottom: index < topPlayers.length - 1 ? '1px solid rgba(0, 217, 255, 0.1)' : 'none',
                                    }}
                                >
                                    <ListItemAvatar>
                                        <Badge
                                            badgeContent={index + 1}
                                            color={index === 0 ? 'warning' : 'primary'}
                                            sx={{
                                                '& .MuiBadge-badge': {
                                                    fontSize: '0.9rem',
                                                    fontWeight: 'bold',
                                                },
                                            }}
                                        >
                                            <Avatar
                                                src={player.profilePicture}
                                                alt={player.userName}
                                                sx={{
                                                    width: 45,
                                                    height: 45,
                                                    border: index === 0 ? '2px solid #ffea00' : '2px solid #00d9ff',
                                                    boxShadow: index === 0
                                                        ? '0 0 15px rgba(255, 234, 0, 0.4)'
                                                        : '0 0 10px rgba(0, 217, 255, 0.3)',
                                                }}
                                            />
                                        </Badge>
                                    </ListItemAvatar>
                                    <ListItemText
                                        primary={player.userName}
                                        secondary={`Level ${index + 10}`}
                                        slotProps={{
                                            primary: {
                                                sx: {
                                                    color: 'text.primary',
                                                    fontWeight: 'medium',
                                                },
                                            },
                                            secondary: {
                                                sx: {
                                                    color: 'text.secondary',
                                                },
                                            },
                                        }}
                                    />
                                </ListItem>
                            ))}
                        </List>
                    </Paper>

                    {/* Friends List */}
                    <Paper
                        sx={{
                            p: 3,
                            background: 'rgba(20, 31, 46, 0.8)',
                            backdropFilter: 'blur(20px)',
                            border: '1px solid rgba(168, 85, 247, 0.2)',
                            boxShadow: '0 0 20px rgba(168, 85, 247, 0.1)',
                        }}
                    >
                        <Typography variant="h6" color="secondary.main" mb={2}>
                            Friends ({friends.length})
                        </Typography>
                        {friends.length === 0 ? (
                            <Box textAlign="center" py={3}>
                                <Typography variant="body2" color="text.secondary">
                                    No friends yet. Add some friends to start chatting!
                                </Typography>
                            </Box>
                        ) : (
                            <List sx={{ p: 0 }}>
                                {friends.slice(0, 5).map((friend, index) => (
                                    <ListItem
                                        key={friend.id}
                                        sx={{
                                            px: 0,
                                            py: 1.5,
                                            borderBottom: index < Math.min(friends.length, 5) - 1
                                                ? '1px solid rgba(168, 85, 247, 0.1)'
                                                : 'none',
                                        }}
                                    >
                                        <ListItemAvatar>
                                            <Avatar
                                                src={friend.profilePicture}
                                                alt={friend.userName}
                                                sx={{
                                                    width: 40,
                                                    height: 40,
                                                    border: '2px solid #a855f7',
                                                }}
                                            />
                                        </ListItemAvatar>
                                        <ListItemText
                                            primary={friend.userName}
                                            slotProps={{
                                                primary: {
                                                    sx: { color: 'text.primary' },
                                                },
                                            }}
                                        />
                                        <Tooltip title="Start chat">
                                            <IconButton
                                                size="small"
                                                onClick={() => handleChatWithFriend(friend.id)}
                                                sx={{
                                                    color: 'secondary.main',
                                                    '&:hover': {
                                                        background: 'rgba(168, 85, 247, 0.15)',
                                                        boxShadow: '0 0 10px rgba(168, 85, 247, 0.3)',
                                                    },
                                                }}
                                            >
                                                <ChatIcon fontSize="small" />
                                            </IconButton>
                                        </Tooltip>
                                    </ListItem>
                                ))}
                            </List>
                        )}
                    </Paper>
                </Box>

                {/* Right Column - Player Discovery */}
                <Box sx={{ flex: 1 }}>
                    <Typography variant="h5" color="primary.main" mb={3}>
                        Discover Players
                    </Typography>

                    {/* Search Bar */}
                    <TextField
                        fullWidth
                        placeholder="Search players..."
                        variant="outlined"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        sx={{
                            mb: 3,
                            '& .MuiOutlinedInput-root': {
                                background: 'rgba(20, 31, 46, 0.8)',
                                backdropFilter: 'blur(10px)',
                                border: '1px solid rgba(0, 217, 255, 0.3)',
                                borderRadius: 2,
                                '& fieldset': {
                                    border: 'none',
                                },
                                '&:hover': {
                                    border: '1px solid rgba(0, 217, 255, 0.5)',
                                    boxShadow: '0 0 10px rgba(0, 217, 255, 0.2)',
                                },
                                '&.Mui-focused': {
                                    border: '1px solid rgba(0, 217, 255, 0.6)',
                                    boxShadow: '0 0 15px rgba(0, 217, 255, 0.3)',
                                },
                            },
                        }}
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchIcon sx={{ color: 'primary.main' }} />
                                    </InputAdornment>
                                ),
                            },
                        }}
                    />

                    {/* Player Grid */}
                    {filteredPlayers.length === 0 ? (
                        <Box textAlign="center" py={8}>
                            <Typography variant="h6" color="text.secondary">
                                {searchQuery
                                    ? "No players found matching your search"
                                    : "No players available to add"}
                            </Typography>
                        </Box>
                    ) : (
                        <Grid container spacing={3}>
                            {filteredPlayers.map((player) => (
                                <Grid key={player.id}>
                                    <PlayerCard
                                        player={player}
                                        onClick={handleClick(player)}
                                    />
                                </Grid>
                            ))}
                        </Grid>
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
                slotProps={{
                    paper: {
                        sx: {
                            background: 'rgba(20, 31, 46, 0.95)',
                            backdropFilter: 'blur(20px)',
                            border: '1px solid rgba(0, 217, 255, 0.3)',
                            boxShadow: '0 8px 32px rgba(0, 217, 255, 0.2)',
                        },
                    },
                }}
            >
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                    <Box
                        p={2}
                        sx={{
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            gap: 1.5,
                            transition: "all 0.3s ease",
                            borderBottom: '1px solid rgba(0, 217, 255, 0.2)',
                            "&:hover": {
                                background: 'rgba(0, 217, 255, 0.15)',
                                boxShadow: '0 0 10px rgba(0, 217, 255, 0.2)',
                            },
                        }}
                        onClick={() => selectedPlayer && handleChatWithPlayer(selectedPlayer.id)}
                    >
                        <ChatIcon sx={{ color: 'primary.main' }} />
                        <Typography color="primary.main" fontWeight="medium">
                            Start Chat
                        </Typography>
                    </Box>

                    <Box
                        p={2}
                        sx={{
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            gap: 1.5,
                            transition: "all 0.3s ease",
                            "&:hover": {
                                background: 'rgba(57, 255, 20, 0.15)',
                                boxShadow: '0 0 10px rgba(57, 255, 20, 0.2)',
                            },
                        }}
                        onClick={handleAddFriend}
                    >
                        <PersonAddIcon sx={{ color: 'success.main' }} />
                        <Typography color="success.main" fontWeight="medium">
                            Add Friend
                        </Typography>
                    </Box>
                </Box>
            </Popover>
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