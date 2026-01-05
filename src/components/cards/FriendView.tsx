import {Typography, Box, Avatar} from "@mui/material";
import type {User} from "../../model/User.ts";

interface FriendProps {
    friend: User;
    onClick: () => void;
}

export function FriendView({friend, onClick}: FriendProps) {

    return (
        <Box
            onClick={onClick}
            sx={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                p: 1.5,
                width: 200, //TODO
                backgroundColor: "primary.dark",
            }}
        >
            <Avatar
                src={friend.profilePicture}
                alt={"player.userName"}
                sx={{
                    cursor: "pointer",
                    width: 50,
                    height: 50,
                    boxShadow: 4,
                }}
            />

            <Box sx={{display: "flex", flexDirection: "column"}}>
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
        </Box>
    );
}