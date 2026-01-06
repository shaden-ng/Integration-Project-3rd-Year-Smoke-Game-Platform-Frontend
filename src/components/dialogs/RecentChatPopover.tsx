import {
    Box,
    List,
    Popover,
    Typography,
} from "@mui/material";
import {type RecentChat, RecentChatItem} from "../RecentChatComponent.tsx";

interface RecentChatsPopoverProps {
    anchorEl: HTMLElement | null;
    open: boolean;
    recentChats: RecentChat[];
    currentUserId?: string;
    onClose: () => void;
    onChatSelect: (chat: RecentChat) => void;
}

export function RecentChatsPopover({
                                       anchorEl,
                                       open,
                                       recentChats,
                                       currentUserId,
                                       onClose,
                                       onChatSelect,
                                   }: RecentChatsPopoverProps) {
    return (
        <Popover
            open={open}
            anchorEl={anchorEl}
            onClose={onClose}
            anchorOrigin={{
                vertical: "bottom",
                horizontal: "right",
            }}
            transformOrigin={{
                vertical: "top",
                horizontal: "right",
            }}
        >
            <Box sx={{ width: 320, maxHeight: 400 }}>
                {/* Header */}
                <Box
                    sx={{
                        p: 2,
                        borderBottom: 1,
                        borderColor: "divider",
                    }}
                >
                    <Typography variant="h6" fontWeight={600}>
                        Recent Chats
                    </Typography>
                </Box>

                {/* Content */}
                <List sx={{ p: 0 }}>
                    {recentChats.length === 0 ? (
                        <Box sx={{ p: 3, textAlign: "center" }}>
                            <Typography variant="body2" color="text.secondary">
                                No recent chats
                            </Typography>
                        </Box>
                    ) : (
                        recentChats.map((chat) => (
                            <RecentChatItem
                                key={chat.id}
                                chatRoom={chat}
                                currentUserId={currentUserId}
                                onClick={() => onChatSelect(chat)}
                            />
                        ))
                    )}
                </List>
            </Box>
        </Popover>
    );
}
