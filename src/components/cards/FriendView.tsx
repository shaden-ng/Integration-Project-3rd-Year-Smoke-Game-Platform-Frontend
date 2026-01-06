import {Typography, Box, Avatar, IconButton, Tooltip} from "@mui/material";
import type {User} from "../../model/User.ts";
import ChatIcon from '@mui/icons-material/Chat';

interface FriendProps {
    friend: User;
    onClick: () => void;
    onChatClick?: () => void;
    showChatButton?: boolean;
}

export function FriendView({friend, onClick, onChatClick, showChatButton = false}: FriendProps) {

    return (
        <Box
            sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                p: 1.5,
                width: showChatButton ? "100%" : 200,
                backgroundColor: "primary.dark",
                cursor: showChatButton ? "default" : "pointer",
            }}
            onClick={!showChatButton ? onClick : undefined}
        >
            <Avatar
                src={friend.profilePicture}
                alt={friend.userName}
                sx={{
                    cursor: "pointer",
                    width: 50,
                    height: 50,
                    boxShadow: 4,
                }}
                onClick={onClick}
            />

            <Box sx={{display: "flex", flexDirection: "column", flex: 1}}>
                <Typography
                    fontWeight="bold"
                    fontSize="1.2rem"
                >
                    {friend.userName}
                </Typography>

                <Typography
                    fontSize="1rem"
                    fontWeight="bold"
                >
                    {friend.points} points
                </Typography>
            </Box>

            {showChatButton && onChatClick && (
                <Tooltip title="Start chat">
                    <IconButton
                        size="small"
                        onClick={(e) => {
                            e.stopPropagation();
                            onChatClick();
                        }}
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
            )}
        </Box>
    );
}