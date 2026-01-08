import { useNavigate } from "react-router";
import {useState, useMemo, type ChangeEvent} from "react";
import {
    AppBar,
    Badge,
    Box,
    Button,
    IconButton,
    InputBase,
    Toolbar,
    Tooltip,
    Typography,
    Popover,
    List,
    ListItemButton,
    ListItemText,
    ListItemAvatar,
    Avatar,
} from "@mui/material";
import ChatBubbleOutlineOutlinedIcon from '@mui/icons-material/ChatBubbleOutlineOutlined';
import { useSecurity } from "../../hooks/useSecurity.ts";
import NotificationsIcon from '@mui/icons-material/Notifications';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import { usePlayerInProgressLobby } from "../../hooks/useLobby.ts";
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';
import { useUnreadNotifications, useMarkNotificationAsRead, useDeleteNotification, usePlayerNotifications } from "../../hooks/useNotification.ts";
import { NotificationPanel } from "../dialogs/NotificationPanel.tsx";
import { useGetAllGames } from "../../hooks/useGames.ts";
import { usePrivateChats } from "../../hooks/useChat.ts";
import "./menubar.scss";
import {useAcceptFriendRequest, useRemoveFriendRequest} from "../../hooks/useFriends.ts";
import {RecentChatsPopover} from "../dialogs/RecentChatPopover.tsx";

export function MenuBar() {
    const navigate = useNavigate();
    const { loggedInUser, isAuthenticated, isInitialised, goToAccount } = useSecurity();
    const isLoggedIn = isAuthenticated();
    const [notificationPanelOpen, setNotificationPanelOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [searchAnchorEl, setSearchAnchorEl] = useState<HTMLElement | null>(null);
    const [chatAnchorEl, setChatAnchorEl] = useState<HTMLElement | null>(null);

    const { data: inProgressLobby } = usePlayerInProgressLobby(loggedInUser?.id);
    const { data: unreadNotifications = [] } = useUnreadNotifications(loggedInUser?.id);
    const { data: allNotifications = [], isLoading: notificationsLoading } = usePlayerNotifications(loggedInUser?.id);
    const { mutate: markAsRead } = useMarkNotificationAsRead();
    const { mutate: deleteNotification } = useDeleteNotification();
    const { games } = useGetAllGames();
    const { newFriend } = useAcceptFriendRequest();
    const { removeFriend } = useRemoveFriendRequest();

    const { data: privateChats = [] } = usePrivateChats(loggedInUser?.id);

    const pages = [
        { name: 'Store', path: '/store' },
        { name: 'Library', path: '/library' },
        { name: 'Dashboard', path: '/dashboard' },
        { name: 'Community', path: '/community' },
        { name: 'Lobby', path: '/lobby' },
    ];

    const filteredGames = useMemo(() => {
        if (!searchQuery.trim()) return [];

        const query = searchQuery.toLowerCase();
        return games
            .filter(game =>
                game.name.toLowerCase().includes(query) ||
                game.description.toLowerCase().includes(query) ||
                game.developer.toLowerCase().includes(query)
            )
            .slice(0, 5);
    }, [searchQuery, games]);

    const recentChats = useMemo(() => {
        return privateChats
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .slice(0, 5);
    }, [privateChats]);

    const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        setSearchQuery(value);

        if (value.trim()) {
            if (!searchAnchorEl) {
                const searchContainer = event.currentTarget.parentElement;
                setSearchAnchorEl(searchContainer as HTMLElement);
            }
        } else {
            setSearchAnchorEl(null);
        }
    };

    const handleGameSelect = (gameId: string) => {
        navigate(`/store/game/${gameId}`);
        setSearchQuery("");
        setSearchAnchorEl(null);
    };

    const handleSearchClose = () => {
        setSearchAnchorEl(null);
    };

    const handleChatClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        setChatAnchorEl(event.currentTarget);
    };

    const handleChatClose = () => {
        setChatAnchorEl(null);
    };

    const handleChatSelect = (chatRoom: any) => {
        const otherUserId = chatRoom.participantIds.find((id: string) => id !== loggedInUser?.id);
        if (otherUserId) {
            navigate(`/chat/${otherUserId}`);
            handleChatClose();
        }
    };

    const handleMarkAsRead = (notificationId: string) => {
        if (loggedInUser?.id) {
            markAsRead({ playerId: loggedInUser.id, notificationId });
        }
    };

    const handleDeleteNotification = (notificationId: string) => {
        if (loggedInUser?.id) {
            deleteNotification({ playerId: loggedInUser.id, notificationId });
        }
    };

    if (!isInitialised) {
        return <div>Loading...</div>;
    }

    const handleAcceptFriendRequest = (notificationId: string) => {
        const notification = allNotifications.find(n => n.id === notificationId);
        if (loggedInUser?.id && notification) {
            newFriend(notification.senderId);
        }
        handleMarkAsRead(notificationId);
    };

    const handleRejectFriendRequest = (notificationId: string) => {
        const notification = allNotifications.find(n => n.id === notificationId);
        if (loggedInUser?.id && notification) {
            removeFriend(notification.senderId);
        }
        handleMarkAsRead(notificationId);
    };

    // TODO count unread messages across all chats
    const unreadChatsCount = 0;
    return (
        <>
            <AppBar
                position="static"
                sx={{
                    background: 'linear-gradient(90deg, rgba(0, 229, 255, 0.1) 0%, rgba(186, 104, 200, 0.1) 100%)',
                    backdropFilter: 'blur(20px)',
                    borderBottom: '1px solid',
                    borderColor: 'primary.main',
                    boxShadow: '0 4px 24px rgba(0, 229, 255, 0.15)',
                }}
            >
                <Toolbar className="menu-bar__toolbar">
                    <Typography
                        variant="h4"
                        className="menu-bar__logo"
                        sx={{ display: { xs: 'none', sm: 'block' } }}
                        onClick={() => navigate('/store')}
                    >
                        Smoke
                    </Typography>

                    <div className="menu-bar__search-container" id="search-container">
                        <div className="menu-bar__search-icon">
                            <SearchIcon />
                        </div>
                        <InputBase
                            className="menu-bar__search-input"
                            placeholder="Search games…"
                            value={searchQuery}
                            onChange={handleSearchChange}
                        />
                    </div>

                    <Popover
                        open={Boolean(searchAnchorEl) && filteredGames.length > 0}
                        anchorEl={searchAnchorEl}
                        onClose={handleSearchClose}
                        disableAutoFocus
                        disableEnforceFocus
                        anchorOrigin={{
                            vertical: 'bottom',
                            horizontal: 'left',
                        }}
                    >
                        <List>
                            {filteredGames.map((game) => (
                                <ListItemButton
                                    key={game.id}
                                    onClick={() => handleGameSelect(game.id)}
                                >
                                    <ListItemAvatar>
                                        <Avatar
                                            src={game.displayImage}
                                            alt={game.name}
                                            variant="rounded"
                                        />
                                    </ListItemAvatar>
                                    <ListItemText
                                        primary={game.name}
                                        secondary={`${game.developer} • €${game.price.toFixed(2)}`}
                                    />
                                </ListItemButton>
                            ))}
                        </List>
                    </Popover>

                    <Box sx={{ flexGrow: 1 }} />

                    <Box sx={{ flexGrow: 1, display: 'flex' }}>
                        {pages.map((page) => {
                            const isActive = location.pathname === page.path;
                            return (
                                <Button
                                    color="inherit"
                                    key={page.name}
                                    onClick={() => navigate(page.path)}
                                    className={`menu-bar__nav-button ${isActive ? 'menu-bar__nav-button--active' : ''}`}
                                >
                                    <Typography variant="h5" fontSize="1rem">{page.name}</Typography>
                                </Button>
                            );
                        })}
                    </Box>
                    <Box sx={{ flexGrow: 1 }} />

                    {isLoggedIn && (
                        <>
                            <Box sx={{ display: 'flex' }}>
                                <IconButton color="inherit" onClick={() => navigate('/basket')}>
                                    <ShoppingBasketIcon />
                                </IconButton>

                                {inProgressLobby && (
                                    <Tooltip title="You have an active match! Click to continue.">
                                        <IconButton
                                            color="inherit"
                                            onClick={() => navigate(`/match/${inProgressLobby.id}`)}
                                            className="menu-bar__pulse-icon"
                                        >
                                            <Badge
                                                badgeContent="!"
                                                color="error"
                                                className="menu-bar__notification-badge"
                                            >
                                                <SportsEsportsIcon sx={{ fontSize: '1.75rem' }} />
                                            </Badge>
                                        </IconButton>
                                    </Tooltip>
                                )}

                                <Tooltip title="My Achievements">
                                    <IconButton
                                        color="inherit"
                                        onClick={() => navigate('/achievements')}
                                    >
                                        <EmojiEventsIcon sx={{ color: 'warning.main' }} />
                                    </IconButton>
                                </Tooltip>

                                <IconButton color="inherit" onClick={handleChatClick}>
                                    <Badge badgeContent={unreadChatsCount} color="error">
                                        <ChatBubbleOutlineOutlinedIcon />
                                    </Badge>
                                </IconButton>

                                <IconButton
                                    color="inherit"
                                    onClick={() => setNotificationPanelOpen(true)}
                                >
                                    <Badge
                                        badgeContent={unreadNotifications.length}
                                        color="error"
                                    >
                                        <NotificationsIcon />
                                    </Badge>
                                </IconButton>

                                <IconButton
                                    onClick={goToAccount}
                                    color="inherit"
                                >
                                    <Typography variant="h6">
                                        {loggedInUser?.userName}
                                    </Typography>
                                </IconButton>
                            </Box>
                        </>
                    )}
                </Toolbar>
            </AppBar>

            <RecentChatsPopover
                anchorEl={chatAnchorEl}
                open={Boolean(chatAnchorEl)}
                recentChats={recentChats}
                currentUserId={loggedInUser?.id}
                onClose={handleChatClose}
                onChatSelect={handleChatSelect}
            />

            <NotificationPanel
                open={notificationPanelOpen}
                onClose={() => setNotificationPanelOpen(false)}
                notifications={allNotifications}
                onMarkAsRead={handleMarkAsRead}
                onAcceptFriendRequest={handleAcceptFriendRequest}
                onRejectFriendRequest={handleRejectFriendRequest}
                onDelete={handleDeleteNotification}
                isLoading={notificationsLoading}
            />
        </>
    );
}