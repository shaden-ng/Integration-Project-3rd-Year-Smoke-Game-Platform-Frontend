import {Box, Typography, Badge} from "@mui/material";
import type { User } from "../../model/User.ts";

interface PlayerProps {
    player: User;
}

export function PlayerView({ player }: PlayerProps) {
    return (
        <Box
            sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                width: "100%",
                p: 1.5,
                backgroundColor: "primary.main",
            }}
        >
            <Badge
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                variant="dot"
                color="success"
                sx={{
                    "& .MuiBadge-badge": {
                        width: 14,
                        height: 14,
                        borderRadius: "50%",
                        border: "2px solid",
                    },
                }}
            >
                <Box
                    onClick={() => console.log("pressed")}
                    component="img"
                    src={player.profilePicture}
                    alt={"player.userName"}
                    sx={{
                        cursor: "pointer",
                        width: 96,
                        height: 96,
                        borderRadius: 2,
                        boxShadow: 3,
                    }}
                />
            </Badge>

            <Box sx={{ display: "flex", flexDirection: "column" }}>
                <Typography
                    variant="h1"
                    fontWeight="bold"
                    fontSize="2rem"
                >
                    {player.userName}
                </Typography>

                <Typography
                    fontSize="1.2rem"
                    fontWeight="bold"
                >
                    {player.points ?? 0} points
                </Typography>

                <Typography
                    fontSize="0.85rem"
                    color="success"
                    fontWeight="bold"
                    lineHeight={2}
                >
                    Online
                </Typography>
            </Box>
        </Box>
    );
}
