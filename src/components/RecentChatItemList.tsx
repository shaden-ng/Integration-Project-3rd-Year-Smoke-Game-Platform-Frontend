import {useChatMessages} from "../hooks/useChat.ts";

export interface RecentChat {
    id: string;
    participantIds: string[];
}

import type { Message } from "../model/Message";
import {
    Avatar,
    CircularProgress,
    ListItemAvatar,
    ListItemButton,
    ListItemText,
    Typography,
} from "@mui/material";
import {usePlayer} from "../hooks/usePlayers.ts";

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

    const { player, isLoading } = usePlayer(otherUserId!);

    if (isLoading) {
        return <CircularProgress/>
    }

    return (
        <ListItemButton onClick={onClick}>
            <ListItemAvatar>
                <Avatar>
                    <Avatar src={player?.profilePicture} alt={player?.userName}>
                        {player?.userName?.charAt(0).toUpperCase() || "?"}
                    </Avatar>
                </Avatar>
            </ListItemAvatar>

            <ListItemText
                primary={
                    <Typography variant="body1" fontWeight={500}>
                        {player?.userName || "Unknown Player"}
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
