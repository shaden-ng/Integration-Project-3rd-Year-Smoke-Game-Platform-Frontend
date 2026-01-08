import {
    Drawer,
    Box,
    Typography,
    IconButton,
    List,
    ListItem,
    ListItemText,
    Chip,
    Divider,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckIcon from '@mui/icons-material/Check';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import GamepadIcon from '@mui/icons-material/Gamepad';
import type { Notification, NotificationType } from '../../model/Notification';

interface NotificationPanelProps {
    open: boolean;
    onClose: () => void;
    notifications: Notification[];
    onMarkAsRead: (notificationId: string) => void;
    onAcceptFriendRequest: (notificationId: string) => void;
    onRejectFriendRequest: (notificationId: string) => void;
    onDelete: (notificationId: string) => void;
    isLoading: boolean;
}

function getNotificationIcon(type: NotificationType) {
    switch (type) {
        case 'NEW_ACHIEVEMENT':
            return <EmojiEventsIcon />;
        case 'TURN_CHANGE':
            return <GamepadIcon />;
        case 'FRIEND_REQUEST_SENT':
            return <GroupAddIcon />;
        case 'FRIEND_REQUEST_ACCEPTED':
            return <GroupAddIcon />;
        case 'PURCHASE_CONFIRMATION':
            return <ShoppingCartIcon />;
        default:
            return <EmojiEventsIcon />;
    }
}

function getNotificationColor(
    type: NotificationType
): 'primary' | 'success' | 'info' | 'warning' {
    switch (type) {
        case 'NEW_ACHIEVEMENT':
            return 'warning';
        case 'TURN_CHANGE':
            return 'info';
        case 'FRIEND_REQUEST_SENT':
            return 'warning';
        case 'FRIEND_REQUEST_ACCEPTED':
            return 'success';
        case 'PURCHASE_CONFIRMATION':
            return 'primary';
        default:
            return 'primary';
    }
}

function formatTimeAgo(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
    return date.toLocaleDateString();
}

export function NotificationPanel({
                                      open,
                                      onClose,
                                      notifications,
                                      onMarkAsRead,
                                      onAcceptFriendRequest,
                                      onRejectFriendRequest,
                                      onDelete,
                                      isLoading,
                                  }: NotificationPanelProps) {
    const unreadNotifications = notifications.filter(n => !n.isRead);
    const readNotifications = notifications.filter(n => n.isRead);

    const isFriendRequest = (type: NotificationType) =>
        type === 'FRIEND_REQUEST_SENT' || type === 'FRIEND_REQUEST_ACCEPTED';

    return (
        <Drawer
            anchor="right"
            open={open}
            onClose={onClose}
            sx={{
                '& .MuiDrawer-paper': {
                    width: { xs: '100%', sm: 420 },
                    bgcolor: 'background.default',
                },
            }}
        >
            <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <Box
                    sx={{
                        p: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        borderBottom: 1,
                        borderColor: 'divider',
                    }}
                >
                    <Typography variant="h6" fontWeight={600}>
                        Notifications
                    </Typography>
                    <IconButton onClick={onClose} size="small">
                        <CloseIcon />
                    </IconButton>
                </Box>

                <Box sx={{ flex: 1, overflow: 'auto', p: 2 }}>
                    {isLoading ? (
                        <Typography
                            color="text.secondary"
                            textAlign="center"
                            sx={{ mt: 4 }}
                        >
                            Loading notifications...
                        </Typography>
                    ) : notifications.length === 0 ? (
                        <Box sx={{ textAlign: 'center', mt: 8 }}>
                            <Typography variant="h6" color="text.secondary" gutterBottom>
                                No notifications
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                You're all caught up!
                            </Typography>
                        </Box>
                    ) : (
                        <>
                            {unreadNotifications.length > 0 && (
                                <>
                                    <Typography
                                        variant="subtitle2"
                                        color="text.secondary"
                                        sx={{ mb: 1, fontWeight: 600 }}
                                    >
                                        NEW ({unreadNotifications.length})
                                    </Typography>
                                    <List sx={{ mb: 2 }}>
                                        {unreadNotifications.map(notification => (
                                            <ListItem
                                                key={notification.id}
                                                sx={{
                                                    bgcolor: 'action.hover',
                                                    borderRadius: 1,
                                                    mb: 1,
                                                    alignItems: 'flex-start',
                                                }}
                                                secondaryAction={
                                                    isFriendRequest(notification.type) ? (
                                                        <Box sx={{ display: 'flex', gap: 0.5 }}>
                                                            <IconButton
                                                                size="small"
                                                                onClick={() =>
                                                                    onAcceptFriendRequest(notification.id)
                                                                }
                                                                sx={{
                                                                    color: 'primary.light',
                                                                    '&:hover': {
                                                                        background: 'primary.main',
                                                                        opacity: 0.2,
                                                                    },
                                                                }}
                                                            >
                                                                <CheckIcon fontSize="small" />
                                                            </IconButton>
                                                            <IconButton
                                                                size="small"
                                                                onClick={() =>
                                                                    onRejectFriendRequest(notification.id)
                                                                }
                                                                sx={{
                                                                    color: 'error.main',
                                                                    '&:hover': {
                                                                        background: 'error.main',
                                                                        opacity: 0.2,
                                                                    },
                                                                }}
                                                            >
                                                                <DeleteIcon fontSize="small" />
                                                            </IconButton>
                                                        </Box>
                                                    ) : (
                                                        <Box sx={{ display: 'flex', gap: 0.5 }}>
                                                            <IconButton
                                                                size="small"
                                                                onClick={() =>
                                                                    onMarkAsRead(notification.id)
                                                                }
                                                                sx={{
                                                                    color: 'primary.light',
                                                                    '&:hover': {
                                                                        background: 'primary.main',
                                                                        opacity: 0.2,
                                                                    },
                                                                }}
                                                            >
                                                                <CheckIcon fontSize="small" />
                                                            </IconButton>
                                                            <IconButton
                                                                size="small"
                                                                onClick={() => onDelete(notification.id)}
                                                                sx={{
                                                                    color: 'error.main',
                                                                    '&:hover': {
                                                                        background: 'error.main',
                                                                        opacity: 0.2,
                                                                    },
                                                                }}
                                                            >
                                                                <DeleteIcon fontSize="small" />
                                                            </IconButton>
                                                        </Box>
                                                    )
                                                }
                                            >
                                                <Box sx={{ mr: 2, mt: 0.5 }}>
                                                    <Chip
                                                        icon={getNotificationIcon(notification.type)}
                                                        label=""
                                                        size="small"
                                                        color={getNotificationColor(notification.type)}
                                                        sx={{
                                                            width: 40,
                                                            height: 40,
                                                            borderRadius: '50%',
                                                            '& .MuiChip-icon': { mx: 0 },
                                                        }}
                                                    />
                                                </Box>
                                                <ListItemText
                                                    primary={
                                                        <Typography variant="body2" fontWeight={600}>
                                                            {notification.title}
                                                        </Typography>
                                                    }
                                                    secondary={
                                                        <>
                                                            <Typography
                                                                variant="body2"
                                                                color="text.secondary"
                                                            >
                                                                {notification.description}
                                                            </Typography>
                                                            <Typography
                                                                variant="caption"
                                                                color="text.secondary"
                                                            >
                                                                {formatTimeAgo(notification.createdAt)}
                                                            </Typography>
                                                        </>
                                                    }
                                                />
                                            </ListItem>
                                        ))}
                                    </List>
                                </>
                            )}

                            {readNotifications.length > 0 && (
                                <>
                                    <Divider sx={{ my: 2 }} />
                                    <Typography
                                        variant="subtitle2"
                                        color="text.secondary"
                                        sx={{ mb: 1, fontWeight: 600 }}
                                    >
                                        EARLIER
                                    </Typography>
                                    <List>
                                        {readNotifications.map(notification => (
                                            <ListItem
                                                key={notification.id}
                                                sx={{
                                                    borderRadius: 1,
                                                    mb: 1,
                                                    opacity: 0.7,
                                                    alignItems: 'flex-start',
                                                }}
                                                secondaryAction={
                                                    <IconButton
                                                        size="small"
                                                        onClick={() => onDelete(notification.id)}
                                                    >
                                                        <DeleteIcon fontSize="small" />
                                                    </IconButton>
                                                }
                                            >
                                                <Box sx={{ mr: 2, mt: 0.5 }}>
                                                    <Chip
                                                        icon={getNotificationIcon(notification.type)}
                                                        label=""
                                                        size="small"
                                                        variant="outlined"
                                                        sx={{
                                                            width: 40,
                                                            height: 40,
                                                            borderRadius: '50%',
                                                            '& .MuiChip-icon': { mx: 0 },
                                                        }}
                                                    />
                                                </Box>
                                                <ListItemText
                                                    primary={
                                                        <Typography variant="body2">
                                                            {notification.title}
                                                        </Typography>
                                                    }
                                                    secondary={
                                                        <>
                                                            <Typography
                                                                variant="body2"
                                                                color="text.secondary"
                                                            >
                                                                {notification.description}
                                                            </Typography>
                                                            <Typography
                                                                variant="caption"
                                                                color="text.secondary"
                                                            >
                                                                {formatTimeAgo(notification.createdAt)}
                                                            </Typography>
                                                        </>
                                                    }
                                                />
                                            </ListItem>
                                        ))}
                                    </List>
                                </>
                            )}
                        </>
                    )}
                </Box>
            </Box>
        </Drawer>
    );
}
