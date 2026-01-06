import {useChatMessages} from "../hooks/useChat.ts";

export interface RecentChat {
    id: string;
    participantIds: string[];
}

import type { Message } from "../model/Message";
import {
    Avatar,
    ListItemAvatar,
    ListItemButton,
    ListItemText,
    Typography,
} from "@mui/material";

interface RecentChatItemProps {
    chatRoom: RecentChat;
    currentUserId?: string;
    onClick: () => void;
}

export function RecentChatItem({
                                   chatRoom,
                                   currentUserId,
                                   onClick,
                               }: RecentChatItemProps) {
    const { data: messages = [] } = useChatMessages(chatRoom.id);

    const lastMessage: Message | undefined =
        messages.length > 0 ? messages[messages.length - 1] : undefined;

    const otherUserId = chatRoom.participantIds.find(
        (id) => id !== currentUserId
    );

    return (
        <ListItemButton onClick={onClick}>
            <ListItemAvatar>
                <Avatar>
                    {otherUserId ? otherUserId.substring(0, 2).toUpperCase() : "??"}
                </Avatar>
            </ListItemAvatar>

            <ListItemText
                primary={
                    <Typography variant="body1" fontWeight={500}>
                        User {otherUserId?.substring(0, 8)}
                    </Typography>
                }
                secondary={
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                        }}
                    >
                        {lastMessage?.content ?? "No messages yet"}
                    </Typography>
                }
            />
        </ListItemButton>
    );
}
