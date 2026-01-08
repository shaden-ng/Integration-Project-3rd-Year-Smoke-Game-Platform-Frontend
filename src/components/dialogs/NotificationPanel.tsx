import {
    Drawer,
    Box,
    Typography,
    IconButton,
    List,
    ListItem,
    ListItemText,
    // Chip,
    Divider, Avatar,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckIcon from '@mui/icons-material/Check';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import GamepadIcon from '@mui/icons-material/Gamepad';
import type {Notification, NotificationType} from '../../model/Notification';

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
            return <EmojiEventsIcon/>;
        case 'TURN_CHANGE':
            return <GamepadIcon/>;
        case 'FRIEND_REQUEST_SENT':
            return <GroupAddIcon/>;
        case 'FRIEND_REQUEST_ACCEPTED':
            return <GroupAddIcon/>;
        case 'PURCHASE_CONFIRMATION':
            return <ShoppingCartIcon/>;
        default:
            return <EmojiEventsIcon/>;
    }
}

function getNotificationColor(
    type: NotificationType
): 'primary.main' | 'success.main' | 'info.main' | 'warning.main' {
    switch (type) {
        case 'NEW_ACHIEVEMENT':
            return 'warning.main';
        case 'TURN_CHANGE':
            return 'info.main';
        case 'FRIEND_REQUEST_SENT':
            return 'success.main';
        case 'FRIEND_REQUEST_ACCEPTED':
            return 'success.main';
        case 'PURCHASE_CONFIRMATION':
            return 'primary.main';
        default:
            return 'primary.main';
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
                    width: {xs: '100%', sm: 420},
                    background: 'linear-gradient(to bottom, #0a0a0f 0%, #14141f 100%)',
                    borderLeft: '1px solid rgba(0, 217, 255, 0.2)',
                },
            }}
        >
            <Box sx={{display: 'flex', flexDirection: 'column', height: '100%'}}>
                <Box
                    sx={{
                        p: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        borderBottom: '1px solid rgba(0, 217, 255, 0.2)',
                    }}
                >
                    <Typography variant="h6" fontWeight={600} sx={{ color: '#e0e0ff' }}>
                        Notifications
                    </Typography>
                    <IconButton
                        onClick={onClose}
                        size="small"
                        sx={{
                            color: '#00d9ff',
                            '&:hover': {
                                bgcolor: 'rgba(0, 217, 255, 0.1)',
                                boxShadow: '0 0 10px rgba(0, 217, 255, 0.3)',
                            },
                        }}
                    >
                        <CloseIcon/>
                    </IconButton>
                </Box>

                <Box sx={{flex: 1, overflow: 'auto', p: 2}}>
                    {isLoading ? (
                        <Typography
                            color="text.secondary"
                            textAlign="center"
                            sx={{mt: 4}}
                        >
                            Loading notifications...
                        </Typography>
                    ) : notifications.length === 0 ? (
                        <Box sx={{textAlign: 'center', mt: 8}}>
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
                                        sx={{mb: 1, fontWeight: 600}}
                                    >
                                        NEW ({unreadNotifications.length})
                                    </Typography>
                                    <List sx={{mb: 2}}>
                                        {unreadNotifications.map(notification => (
                                            <ListItem
                                                key={notification.id}
                                                sx={{
                                                    bgcolor: 'rgba(0, 217, 255, 0.08)',
                                                    border: '1px solid rgba(0, 217, 255, 0.3)',
                                                    borderRadius: 2,
                                                    mb: 1,
                                                    alignItems: 'flex-start',
                                                    boxShadow: '0 0 15px rgba(0, 217, 255, 0.15)',
                                                }}
                                                secondaryAction={
                                                    isFriendRequest(notification.type) ? (
                                                        <Box sx={{display: 'flex', gap: 0.5}}>
                                                            <IconButton
                                                                size="medium"
                                                                onClick={() =>
                                                                    onAcceptFriendRequest(notification.id)
                                                                }
                                                                sx={{
                                                                    color: '#00d9ff',
                                                                    '&:hover': {backgroundColor: 'success.main'},
                                                                }}
                                                            >
                                                                <CheckIcon fontSize="small"/>
                                                            </IconButton>
                                                            <IconButton
                                                                size="medium"
                                                                onClick={() =>
                                                                    onRejectFriendRequest(notification.id)
                                                                }
                                                                sx={{
                                                                    color: 'error.main',
                                                                    '&:hover': {background: 'rgba(255, 107, 107, 0.2)'},
                                                                }}
                                                            >
                                                                <DeleteIcon fontSize="small"/>
                                                            </IconButton>
                                                        </Box>
                                                    ) : (
                                                        <Box sx={{display: 'flex', gap: 0.5}}>
                                                            <IconButton
                                                                size="medium"
                                                                onClick={() =>
                                                                    onMarkAsRead(notification.id)
                                                                }
                                                                sx={{
                                                                    color: '#00d9ff',
                                                                    '&:hover': {background: 'rgba(0, 217, 255, 0.2)'},
                                                                }}
                                                            >
                                                                <CheckIcon fontSize="small"/>
                                                            </IconButton>
                                                            <IconButton
                                                                size="medium"
                                                                onClick={() => onDelete(notification.id)}
                                                                sx={{
                                                                    color: 'error.main',
                                                                    '&:hover': {background: 'rgba(255, 107, 107, 0.2)'},
                                                                }}
                                                            >
                                                                <DeleteIcon fontSize="small"/>
                                                            </IconButton>
                                                        </Box>
                                                    )
                                                }
                                            >
                                                <Box sx={{mr: 2, mt: 0.5}}>
                                                    <Avatar
                                                        sx={{
                                                            width: 40,
                                                            height: 40,
                                                            borderRadius: '50%',
                                                            bgcolor: '#14141f',
                                                            border: `2px solid ${notification.type === 'NEW_ACHIEVEMENT' ? '#ffea00' : notification.type === 'FRIEND_REQUEST_SENT' || notification.type === 'FRIEND_REQUEST_ACCEPTED' ? '#39ff14' : '#00d9ff'}`,
                                                            color: notification.type === 'NEW_ACHIEVEMENT' ? '#ffea00' : notification.type === 'FRIEND_REQUEST_SENT' || notification.type === 'FRIEND_REQUEST_ACCEPTED' ? '#39ff14' : '#00d9ff',
                                                            boxShadow: notification.type === 'NEW_ACHIEVEMENT'
                                                                ? '0 0 15px rgba(255, 234, 0, 0.4)'
                                                                : notification.type === 'FRIEND_REQUEST_SENT' || notification.type === 'FRIEND_REQUEST_ACCEPTED'
                                                                    ? '0 0 15px rgba(57, 255, 20, 0.4)'
                                                                    : '0 0 15px rgba(0, 217, 255, 0.4)',
                                                        }}
                                                    >{getNotificationIcon(notification.type)}</Avatar>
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
                                    <Divider sx={{my: 2}}/>
                                    <Typography
                                        variant="subtitle2"
                                        color="text.secondary"
                                        sx={{mb: 1, fontWeight: 600}}
                                    >
                                        EARLIER
                                    </Typography>
                                    <List>
                                        {readNotifications.map(notification => (
                                            <ListItem
                                                key={notification.id}
                                                sx={{
                                                    bgcolor: 'rgba(20, 20, 31, 0.5)',
                                                    border: '1px solid rgba(0, 217, 255, 0.1)',
                                                    borderRadius: 2,
                                                    mb: 1,
                                                    opacity: 0.7,
                                                    alignItems: 'flex-start',
                                                }}
                                                secondaryAction={
                                                    <IconButton
                                                        size="medium"
                                                        onClick={() => onDelete(notification.id)}
                                                        sx={{
                                                            '&:hover': {background: 'rgba(255, 107, 107, 0.2)'},
                                                        }}
                                                    >
                                                        <DeleteIcon fontSize="small" sx={{color: 'error.main'}}/>
                                                    </IconButton>
                                                }
                                            >
                                                <Box sx={{mr: 2, mt: 0.5}}>
                                                    <Avatar
                                                        sx={{
                                                            width: 40,
                                                            height: 40,
                                                            borderRadius: '50%',
                                                            bgcolor: '#14141f',
                                                            border: '1px solid rgba(156, 163, 175, 0.3)',
                                                            color: '#9ca3af',
                                                        }}
                                                    >{getNotificationIcon(notification.type)} </Avatar>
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
